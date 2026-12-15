package dev.anurag.portfolio.skill;

import java.util.List;

/** Skills are listed by name only: no proficiency percentages. */
public record SkillGroupResponse(String group, List<String> skills) {
}
