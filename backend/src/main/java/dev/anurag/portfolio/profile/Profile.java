package dev.anurag.portfolio.profile;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "profile")
public class Profile {

	@Id
	private Long id;

	private String fullName;

	private String headline;

	private String email;

	private String githubUrl;

	private String linkedinUrl;

	protected Profile() {
	}

	public String getFullName() { return fullName; }
	public String getHeadline() { return headline; }
	public String getEmail() { return email; }
	public String getGithubUrl() { return githubUrl; }
	public String getLinkedinUrl() { return linkedinUrl; }

}
