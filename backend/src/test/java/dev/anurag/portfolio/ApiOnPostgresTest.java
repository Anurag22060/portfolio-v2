package dev.anurag.portfolio;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.testcontainers.junit.jupiter.Testcontainers;

/** Same checks against real PostgreSQL. Skipped when Docker is unavailable; always runs in CI. */
@Testcontainers(disabledWithoutDocker = true)
@Import(TestcontainersConfiguration.class)
@SpringBootTest
class ApiOnPostgresTest extends AbstractApiIntegrationTest {

}
