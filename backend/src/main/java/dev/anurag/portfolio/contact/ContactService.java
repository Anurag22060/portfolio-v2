package dev.anurag.portfolio.contact;

import java.time.Clock;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import dev.anurag.portfolio.common.RateLimitExceededException;

@Service
public class ContactService {

	private static final Logger log = LoggerFactory.getLogger(ContactService.class);

	private final ContactMessageRepository repository;

	private final ContactNotifier notifier;

	private final Clock clock;

	private final SlidingWindowRateLimiter perClient;

	private final SlidingWindowRateLimiter global;

	ContactService(ContactMessageRepository repository, ContactNotifier notifier, ContactProperties properties,
			Clock clock) {
		this.repository = repository;
		this.notifier = notifier;
		this.clock = clock;
		this.perClient = new SlidingWindowRateLimiter(properties.perClientMax(), properties.window(), clock);
		this.global = new SlidingWindowRateLimiter(properties.globalMax(), properties.window(), clock);
	}

	@Transactional
	public void submit(ContactRequest request, String clientKey) {
		long wait = Math.max(perClient.tryAcquire(clientKey), global.tryAcquire("*"));
		if (wait > 0) {
			throw new RateLimitExceededException(wait);
		}
		if (request.website() != null && !request.website().isBlank()) {
			log.info("Contact honeypot tripped; message dropped");
			return;
		}
		ContactMessage saved = repository.save(new ContactMessage(request.name().strip(), request.email().strip(),
				request.message().strip(), clock.instant()));
		if (notifier.send(saved)) {
			saved.markEmailSent();
		}
	}

}
