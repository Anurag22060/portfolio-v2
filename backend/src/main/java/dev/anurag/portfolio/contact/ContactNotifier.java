package dev.anurag.portfolio.contact;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Component;

/** Emails the owner when a message arrives. Does nothing unless mail and notify-to are configured. */
@Component
class ContactNotifier {

	private static final Logger log = LoggerFactory.getLogger(ContactNotifier.class);

	private final ObjectProvider<JavaMailSender> mailSender;

	private final ContactProperties properties;

	ContactNotifier(ObjectProvider<JavaMailSender> mailSender, ContactProperties properties) {
		this.mailSender = mailSender;
		this.properties = properties;
	}

	/** @return true if an email was handed to the mail server. Never throws. */
	boolean send(ContactMessage message) {
		JavaMailSender sender = mailSender.getIfAvailable();
		String to = properties.notifyTo();
		if (sender == null || to == null || to.isBlank()) {
			return false;
		}
		try {
			SimpleMailMessage mail = new SimpleMailMessage();
			mail.setTo(to);
			mail.setReplyTo(message.getEmail());
			mail.setSubject("Portfolio contact from " + message.getName().replaceAll("[\\r\\n]+", " "));
			mail.setText("From: " + message.getName() + " <" + message.getEmail() + ">\n\n" + message.getMessage());
			sender.send(mail);
			return true;
		}
		catch (MailException ex) {
			// Log the id only: no visitor details in logs.
			log.warn("Could not email contact message {}: {}", message.getId(), ex.getClass().getSimpleName());
			return false;
		}
	}

}
