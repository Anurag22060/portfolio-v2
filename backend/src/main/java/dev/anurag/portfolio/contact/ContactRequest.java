package dev.anurag.portfolio.contact;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * @param website honeypot: hidden in the form, real visitors leave it empty. Bots that fill it
 *                get a normal-looking success response and nothing is stored.
 */
public record ContactRequest(
		@NotBlank(message = "Name is required") @Size(max = 100, message = "Name must be at most 100 characters") String name,
		@NotBlank(message = "Email is required") @Email(message = "Email is not valid") @Size(max = 254, message = "Email is too long") String email,
		@NotBlank(message = "Message is required") @Size(min = 10, max = 2000, message = "Message must be 10 to 2000 characters") String message,
		@Size(max = 200) String website) {
}
