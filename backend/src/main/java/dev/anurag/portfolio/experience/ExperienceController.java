package dev.anurag.portfolio.experience;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;

@RestController
@RequestMapping("/api/v1/experience")
public class ExperienceController {

	private final ExperienceService service;

	ExperienceController(ExperienceService service) {
		this.service = service;
	}

	@GetMapping
	@Operation(summary = "Work experience and internships (confirmed bullets only)")
	public List<ExperienceResponse> experience() {
		return service.list();
	}

}
