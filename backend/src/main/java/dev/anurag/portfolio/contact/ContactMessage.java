package dev.anurag.portfolio.contact;

import java.time.Instant;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "contact_message")
public class ContactMessage {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String name;

	private String email;

	private String message;

	private Instant createdAt;

	private boolean emailSent;

	protected ContactMessage() {
	}

	public ContactMessage(String name, String email, String message, Instant createdAt) {
		this.name = name;
		this.email = email;
		this.message = message;
		this.createdAt = createdAt;
	}

	public Long getId() { return id; }
	public String getName() { return name; }
	public String getEmail() { return email; }
	public String getMessage() { return message; }
	public boolean isEmailSent() { return emailSent; }

	public void markEmailSent() {
		this.emailSent = true;
	}

}
