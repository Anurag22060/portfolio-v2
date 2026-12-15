package dev.anurag.portfolio.experience;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

interface ExperienceRepository extends JpaRepository<Experience, Long> {

	List<Experience> findAllByOrderBySortOrderAsc();

}
