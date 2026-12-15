package dev.anurag.portfolio.profile;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

interface CertificationRepository extends JpaRepository<Certification, Long> {

	List<Certification> findAllByOrderBySortOrderAsc();

}
