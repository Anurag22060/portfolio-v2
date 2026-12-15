package dev.anurag.portfolio.experience;

import java.util.List;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;

@Entity
@Table(name = "experience")
public class Experience {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String company;

	private String kind;

	private int sortOrder;

	@OneToMany
	@JoinColumn(name = "experience_id")
	@OrderBy("sortOrder")
	private List<ExperienceRole> roles;

	@OneToMany
	@JoinColumn(name = "experience_id")
	@OrderBy("sortOrder")
	private List<ExperienceBullet> bullets;

	protected Experience() {
	}

	public String getCompany() { return company; }
	public String getKind() { return kind; }
	public List<ExperienceRole> getRoles() { return roles; }
	public List<ExperienceBullet> getBullets() { return bullets; }

}
