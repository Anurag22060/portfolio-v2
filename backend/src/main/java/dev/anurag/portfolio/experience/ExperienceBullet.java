package dev.anurag.portfolio.experience;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "experience_bullet")
public class ExperienceBullet {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String text;

	private boolean published;

	private int sortOrder;

	protected ExperienceBullet() {
	}

	public String getText() { return text; }
	public boolean isPublished() { return published; }

}
