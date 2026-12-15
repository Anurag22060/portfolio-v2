package dev.anurag.portfolio.project;

import java.util.List;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;

@Entity
@Table(name = "project")
public class Project {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String slug;

	private String name;

	private String tagline;

	private String description;

	private String liveUrl;

	private String repoUrl;

	private String imageUrl;

	private String note;

	private int sortOrder;

	@ManyToMany
	@JoinTable(name = "project_tech", joinColumns = @JoinColumn(name = "project_id"),
			inverseJoinColumns = @JoinColumn(name = "technology_id"))
	@OrderBy("id")
	private List<Technology> technologies;

	@OneToMany
	@JoinColumn(name = "project_id")
	@OrderBy("sortOrder")
	private List<ProjectHighlight> highlights;

	protected Project() {
	}

	public String getSlug() { return slug; }
	public String getName() { return name; }
	public String getTagline() { return tagline; }
	public String getDescription() { return description; }
	public String getLiveUrl() { return liveUrl; }
	public String getRepoUrl() { return repoUrl; }
	public String getImageUrl() { return imageUrl; }
	public String getNote() { return note; }
	public List<Technology> getTechnologies() { return technologies; }
	public List<ProjectHighlight> getHighlights() { return highlights; }

}
