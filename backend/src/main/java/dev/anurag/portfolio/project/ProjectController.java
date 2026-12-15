package dev.anurag.portfolio.project;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;

@RestController
@RequestMapping("/api/v1/projects")
public class ProjectController {

	private final ProjectService service;

	ProjectController(ProjectService service) {
		this.service = service;
	}

	@GetMapping
	@Operation(summary = "All projects")
	public List<ProjectResponse> projects() {
		return service.list();
	}

	@GetMapping("/{slug}")
	@Operation(summary = "One project by slug; 404 if unknown")
	public ProjectResponse project(@PathVariable String slug) {
		return service.get(slug);
	}

}
