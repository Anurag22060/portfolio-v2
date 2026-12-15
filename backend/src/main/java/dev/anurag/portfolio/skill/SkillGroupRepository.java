package dev.anurag.portfolio.skill;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

interface SkillGroupRepository extends JpaRepository<SkillGroup, Long> {

	List<SkillGroup> findAllByOrderBySortOrderAsc();

}
