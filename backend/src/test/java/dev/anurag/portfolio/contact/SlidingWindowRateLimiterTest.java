package dev.anurag.portfolio.contact;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;

import org.junit.jupiter.api.Test;

class SlidingWindowRateLimiterTest {

	static class MutableClock extends Clock {
		Instant now = Instant.parse("2026-01-01T00:00:00Z");
		public java.time.ZoneId getZone() { return ZoneOffset.UTC; }
		public Clock withZone(java.time.ZoneId zone) { return this; }
		public Instant instant() { return now; }
	}

	@Test
	void blocksAfterMaxAndReportsRetryAfter() {
		MutableClock clock = new MutableClock();
		var limiter = new SlidingWindowRateLimiter(2, Duration.ofHours(1), clock);
		assertThat(limiter.tryAcquire("a")).isZero();
		assertThat(limiter.tryAcquire("a")).isZero();
		assertThat(limiter.tryAcquire("a")).isEqualTo(3600);
		assertThat(limiter.tryAcquire("b")).isZero();
	}

	@Test
	void allowsAgainOnceTheWindowPasses() {
		MutableClock clock = new MutableClock();
		var limiter = new SlidingWindowRateLimiter(1, Duration.ofMinutes(10), clock);
		assertThat(limiter.tryAcquire("a")).isZero();
		clock.now = clock.now.plusSeconds(300);
		assertThat(limiter.tryAcquire("a")).isEqualTo(300);
		clock.now = clock.now.plusSeconds(301);
		assertThat(limiter.tryAcquire("a")).isZero();
	}

}
