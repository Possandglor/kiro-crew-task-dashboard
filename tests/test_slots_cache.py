import asyncio

import pytest

from backend.slots_cache import SlotsCache


class Clock:
    def __init__(self) -> None:
        self.now = 1000.0

    def __call__(self) -> float:
        return self.now


@pytest.mark.asyncio
async def test_fresh_answer_is_reused_within_ttl():
    calls = 0

    async def fetch():
        nonlocal calls
        calls += 1
        return [{"key": "k1"}]

    clock = Clock()
    cache = SlotsCache(fetch, clock=clock, ttl_s=3)
    assert await cache.get() == [{"key": "k1"}]
    clock.now += 2
    assert await cache.get() == [{"key": "k1"}]
    assert calls == 1
    clock.now += 2
    await cache.get()
    assert calls == 2


@pytest.mark.asyncio
async def test_slow_fetch_does_not_hold_the_list_past_wait():
    release = asyncio.Event()

    async def fetch():
        await release.wait()
        return [{"key": "k1"}]

    cache = SlotsCache(fetch, wait_s=0.01)
    assert await cache.get() is None  # no answer yet: the list goes on without live state
    release.set()
    await asyncio.sleep(0)
    await asyncio.sleep(0)
    assert await cache.get() == [{"key": "k1"}]


@pytest.mark.asyncio
async def test_concurrent_requests_share_one_fetch():
    calls = 0

    async def fetch():
        nonlocal calls
        calls += 1
        await asyncio.sleep(0.01)
        return [{"key": "k1"}]

    cache = SlotsCache(fetch, wait_s=1)
    results = await asyncio.gather(*(cache.get() for _ in range(5)))
    assert calls == 1
    assert all(r == [{"key": "k1"}] for r in results)


@pytest.mark.asyncio
async def test_failed_fetch_returns_none_and_never_raises():
    async def fetch():
        raise RuntimeError("gateway down")

    cache = SlotsCache(fetch, wait_s=1)
    assert await cache.get() is None


@pytest.mark.asyncio
async def test_stale_answer_is_used_only_up_to_max_stale():
    state = {"fail": False}

    async def fetch():
        if state["fail"]:
            raise RuntimeError("busy")
        return [{"key": "k1"}]

    clock = Clock()
    cache = SlotsCache(fetch, clock=clock, wait_s=1, ttl_s=3, max_stale_s=15)
    assert await cache.get() == [{"key": "k1"}]
    state["fail"] = True
    clock.now += 5  # past TTL, fetch fails: the old answer still counts
    assert await cache.get() == [{"key": "k1"}]
    clock.now += 20  # past max stale: no answer
    assert await cache.get() is None
