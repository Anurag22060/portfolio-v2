package dev.anurag.portfolio.skill;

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
@Table(name = "skill_group")
public class SkillGroup {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String name;

	private int sortOrder;

	@OneToMany
	@JoinColumn(name = "group_id")
	@OrderBy("sortOrder")
	private List<Skill> skills;

	protected SkillGroup() {
	}

	public String getName() { return name; }
	public List<Skill> getSkills() { return skills; }

}
