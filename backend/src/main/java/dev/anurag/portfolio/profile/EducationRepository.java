package dev.anurag.portfolio.profile;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

interface EducationRepository extends JpaRepository<Education, Long> {

	List<Education> findAllByOrderBySortOrderAsc();

}
