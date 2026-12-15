package dev.anurag.portfolio.contact;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.time.Clock;
import java.time.Duration;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

import dev.anurag.portfolio.common.RateLimitExceededException;

class ContactServiceTest {

	ContactMessageRepository repository = mock(ContactMessageRepository.class);

	ContactNotifier notifier = mock(ContactNotifier.class);

	ContactService service;

	@BeforeEach
	void setUp() {
		var props = new ContactProperties(2, 50, Duration.ofHours(1), null);
		service = new ContactService(repository, notifier, props, Clock.systemUTC());
		when(repository.save(any())).thenAnswer(i -> i.getArgument(0));
	}

	ContactRequest valid(String website) {
		return new ContactRequest("  Sam  ", "sam@example.com", "A message that is long enough.", website);
	}

	@Test
	void storesTrimmedMessageAndMarksEmailSent() {
		when(notifier.send(any())).thenReturn(true);
		service.submit(valid(null), "1.1.1.1");
		var captor = ArgumentCaptor.forClass(ContactMessage.class);
		verify(repository).save(captor.capture());
		assertThat(captor.getValue().getName()).isEqualTo("Sam");
		assertThat(captor.getValue().isEmailSent()).isTrue();
	}

	@Test
	void honeypotIsDroppedSilently() {
		service.submit(valid("http://spam.example"), "1.1.1.1");
		verify(repository, never()).save(any());
		verify(notifier, never()).send(any());
	}

	@Test
	void thirdSubmissionFromSameClientIsRateLimited() {
		service.submit(valid(null), "1.1.1.1");
		service.submit(valid(null), "1.1.1.1");
		assertThatThrownBy(() -> service.submit(valid(null), "1.1.1.1"))
			.isInstanceOf(RateLimitExceededException.class)
			.satisfies(e -> assertThat(((RateLimitExceededException) e).getRetryAfterSeconds()).isPositive());
		service.submit(valid(null), "2.2.2.2");
	}

}
