package dev.anurag.portfolio.contact;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/contact")
public class ContactController {

	private final ContactService service;

	ContactController(ContactService service) {
		this.service = service;
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	@Operation(summary = "Send a message (validated, honeypot, rate limited, stored, emailed)")
	public Map<String, String> submit(@Valid @RequestBody ContactRequest request, HttpServletRequest http) {
		service.submit(request, http.getRemoteAddr());
		return Map.of("status", "received");
	}

}
