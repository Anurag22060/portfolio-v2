package dev.anurag.portfolio.profile;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "certification")
public class Certification {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String name;

	private String issuer;

	private int sortOrder;

	protected Certification() {
	}

	public String getName() { return name; }
	public String getIssuer() { return issuer; }

}
