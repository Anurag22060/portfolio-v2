package dev.anurag.portfolio.profile;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "education")
public class Education {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String title;

	private String institution;

	private String period;

	private String score;

	private int sortOrder;

	protected Education() {
	}

	public String getTitle() { return title; }
	public String getInstitution() { return institution; }
	public String getPeriod() { return period; }
	public String getScore() { return score; }

}
