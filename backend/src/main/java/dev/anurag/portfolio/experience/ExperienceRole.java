package dev.anurag.portfolio.experience;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "experience_role")
public class ExperienceRole {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String title;

	private String startDate;

	private String endDate;

	private int sortOrder;

	protected ExperienceRole() {
	}

	public String getTitle() { return title; }
	public String getStartDate() { return startDate; }
	public String getEndDate() { return endDate; }

}
