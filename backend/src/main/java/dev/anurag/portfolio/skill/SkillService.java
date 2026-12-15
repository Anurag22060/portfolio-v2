package dev.anurag.portfolio.skill;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class SkillService {

	private final SkillGroupRepository repository;

	SkillService(SkillGroupRepository repository) {
		this.repository = repository;
	}

	public List<SkillGroupResponse> list() {
		return repository.findAllByOrderBySortOrderAsc().stream()
			.map(g -> new SkillGroupResponse(g.getName(), g.getSkills().stream().map(Skill::getName).toList()))
			.toList();
	}

}
