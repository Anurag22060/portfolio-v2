package dev.anurag.portfolio;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.testcontainers.junit.jupiter.Testcontainers;

/**
 * Smoke test: the full application context starts against a real PostgreSQL container
 * with Flyway migrations applied. Skipped when Docker is unavailable (always runs in CI).
 */
@Testcontainers(disabledWithoutDocker = true)
@Import(TestcontainersConfiguration.class)
@SpringBootTest
class PortfolioApplicationTests {

	@Test
	void contextLoads() {
	}

}
