package dev.anurag.portfolio.profile;

import java.util.List;

public record ProfileResponse(String fullName, String headline, String email, String githubUrl,
		String linkedinUrl, List<EducationItem> education, List<CertificationItem> certifications) {

	public record EducationItem(String title, String institution, String period, String score) {
	}

	public record CertificationItem(String name, String issuer) {
	}

}
