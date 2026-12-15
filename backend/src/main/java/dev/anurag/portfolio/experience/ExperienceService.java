package dev.anurag.portfolio.experience;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ExperienceService {

	private final ExperienceRepository repository;

	ExperienceService(ExperienceRepository repository) {
		this.repository = repository;
	}

	public List<ExperienceResponse> list() {
		return repository.findAllByOrderBySortOrderAsc().stream().map(ExperienceService::toResponse).toList();
	}

	static ExperienceResponse toResponse(Experience e) {
		return new ExperienceResponse(e.getCompany(), e.getKind(),
				e.getRoles().stream().map(r -> new ExperienceResponse.Role(r.getTitle(), r.getStartDate(), r.getEndDate())).toList(),
				// Draft bullets (published = false) must never leave the service.
				e.getBullets().stream().filter(ExperienceBullet::isPublished).map(ExperienceBullet::getText).toList());
	}

}
