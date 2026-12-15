package dev.anurag.portfolio.project;

import java.util.List;

public record ProjectResponse(String slug, String name, String tagline, String description, String liveUrl,
		String repoUrl, String imageUrl, String note, List<String> technologies, List<String> highlights) {
}
