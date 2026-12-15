package dev.anurag.portfolio.contact;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Map;

/** Small in-memory sliding-window limiter. One instance per app; state resets on restart. */
class SlidingWindowRateLimiter {

	private static final int PURGE_THRESHOLD = 10_000;

	private final int max;

	private final Duration window;

	private final Clock clock;

	private final Map<String, Deque<Instant>> hits = new HashMap<>();

	SlidingWindowRateLimiter(int max, Duration window, Clock clock) {
		this.max = max;
		this.window = window;
		this.clock = clock;
	}

	/** Returns 0 if the call is allowed (and counted), else the seconds until it may be retried. */
	synchronized long tryAcquire(String key) {
		Instant now = clock.instant();
		Instant cutoff = now.minus(window);
		if (hits.size() > PURGE_THRESHOLD) {
			hits.values().removeIf(d -> d.isEmpty() || !d.peekLast().isAfter(cutoff));
		}
		Deque<Instant> deque = hits.computeIfAbsent(key, k -> new ArrayDeque<>());
		while (!deque.isEmpty() && !deque.peekFirst().isAfter(cutoff)) {
			deque.pollFirst();
		}
		if (deque.size() >= max) {
			long wait = Duration.between(now, deque.peekFirst().plus(window)).toSeconds();
			return Math.max(1, wait);
		}
		deque.addLast(now);
		return 0;
	}

}
