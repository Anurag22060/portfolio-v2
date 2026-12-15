package dev.anurag.portfolio.experience;

import java.util.List;

public record ExperienceResponse(String company, String kind, List<Role> roles, List<String> bullets) {

	/** endDate is null for the current role. Dates are ISO strings: YYYY-MM or YYYY-MM-DD. */
	public record Role(String title, String startDate, String endDate) {
	}

}
