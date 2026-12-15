package dev.anurag.portfolio.skill;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;

@RestController
@RequestMapping("/api/v1/skills")
public class SkillController {

	private final SkillService service;

	SkillController(SkillService service) {
		this.service = service;
	}

	@GetMapping
	@Operation(summary = "Skills grouped by area")
	public List<SkillGroupResponse> skills() {
		return service.list();
	}

}
