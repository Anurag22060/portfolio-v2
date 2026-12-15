package dev.anurag.portfolio.profile;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import dev.anurag.portfolio.common.NotFoundException;

@Service
@Transactional(readOnly = true)
public class ProfileService {

	private final ProfileRepository profiles;

	private final EducationRepository education;

	private final CertificationRepository certifications;

	ProfileService(ProfileRepository profiles, EducationRepository education,
			CertificationRepository certifications) {
		this.profiles = profiles;
		this.education = education;
		this.certifications = certifications;
	}

	public ProfileResponse getProfile() {
		Profile p = profiles.findAll().stream().findFirst()
			.orElseThrow(() -> new NotFoundException("Profile not found"));
		return new ProfileResponse(p.getFullName(), p.getHeadline(), p.getEmail(), p.getGithubUrl(),
				p.getLinkedinUrl(),
				education.findAllByOrderBySortOrderAsc().stream()
					.map(e -> new ProfileResponse.EducationItem(e.getTitle(), e.getInstitution(), e.getPeriod(),
							e.getScore()))
					.toList(),
				certifications.findAllByOrderBySortOrderAsc().stream()
					.map(c -> new ProfileResponse.CertificationItem(c.getName(), c.getIssuer()))
					.toList());
	}

}
