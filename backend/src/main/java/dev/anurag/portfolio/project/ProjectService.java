package dev.anurag.portfolio.project;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import dev.anurag.portfolio.common.NotFoundException;

@Service
@Transactional(readOnly = true)
public class ProjectService {

	private final ProjectRepository repository;

	ProjectService(ProjectRepository repository) {
		this.repository = repository;
	}

	public List<ProjectResponse> list() {
		return repository.findAllByOrderBySortOrderAsc().stream().map(ProjectService::toResponse).toList();
	}

	public ProjectResponse get(String slug) {
		return repository.findBySlug(slug).map(ProjectService::toResponse)
			.orElseThrow(() -> new NotFoundException("Project not found"));
	}

	private static ProjectResponse toResponse(Project p) {
		return new ProjectResponse(p.getSlug(), p.getName(), p.getTagline(), p.getDescription(), p.getLiveUrl(),
				p.getRepoUrl(), p.getImageUrl(), p.getNote(), p.getTechnologies().stream().map(Technology::getName).toList(),
				p.getHighlights().stream().map(ProjectHighlight::getText).toList());
	}

}
