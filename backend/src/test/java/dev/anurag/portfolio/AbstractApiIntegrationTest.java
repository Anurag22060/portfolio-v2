package dev.anurag.portfolio;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

/**
 * Runs the real Flyway migration, JPA mappings and controllers. Subclasses pick the database:
 * H2 in PostgreSQL mode (always runs) and a PostgreSQL Testcontainer (needs Docker, runs in CI).
 */
@AutoConfigureMockMvc
abstract class AbstractApiIntegrationTest {

	@Autowired
	MockMvc mvc;

	@Test
	void profileHasIdentityEducationAndCertifications() throws Exception {
		mvc.perform(get("/api/v1/profile"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.fullName").value("Anurag Sawal"))
			.andExpect(jsonPath("$.email").value("anuragsawal03@gmail.com"))
			.andExpect(jsonPath("$.education.length()").value(3))
			.andExpect(jsonPath("$.education[0].score").value("CGPA 8.96"))
			.andExpect(jsonPath("$.certifications.length()").value(2));
	}

	@Test
	void experienceShowsProgressionButHidesDraftBullets() throws Exception {
		mvc.perform(get("/api/v1/experience"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$[0].company").value("Cognizant"))
			.andExpect(jsonPath("$[0].roles[0].title").value("Software Engineer"))
			.andExpect(jsonPath("$[0].roles[0].endDate").doesNotExist())
			.andExpect(jsonPath("$[0].roles.length()").value(3))
			.andExpect(jsonPath("$[0].bullets.length()").value(0))
			.andExpect(content().string(org.hamcrest.Matchers.not(org.hamcrest.Matchers.containsString("automation testing alongside"))))
			.andExpect(jsonPath("$.length()").value(3));
	}

	@Test
	void skillsAreGroupedWithJavaFirstAndNoPercentages() throws Exception {
		mvc.perform(get("/api/v1/skills"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$[0].group").value("Backend"))
			.andExpect(jsonPath("$[0].skills[0]").value("Java"))
			.andExpect(content().string(org.hamcrest.Matchers.not(org.hamcrest.Matchers.containsString("%"))));
	}

	@Test
	void projectsListAndDetail() throws Exception {
		mvc.perform(get("/api/v1/projects"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.length()").value(2))
			.andExpect(jsonPath("$[0].slug").value("buildora"))
			.andExpect(jsonPath("$[1].slug").value("ai-mock-interview"));
		mvc.perform(get("/api/v1/projects/buildora"))
			.andExpect(status().isOk())
			.andExpect(jsonPath("$.liveUrl").value("https://buildora-build.vercel.app"))
			.andExpect(jsonPath("$.technologies.length()").value(12))
			.andExpect(jsonPath("$.highlights.length()").value(6));
	}

	@Test
	void unknownProjectIs404ProblemDocument() throws Exception {
		mvc.perform(get("/api/v1/projects/nope"))
			.andExpect(status().isNotFound())
			.andExpect(jsonPath("$.title").value("Not found"));
	}

	@Test
	void contactMessageIsAccepted() throws Exception {
		mvc.perform(post("/api/v1/contact").contentType(MediaType.APPLICATION_JSON)
			.content("""
					{"name":"Test Visitor","email":"visitor@example.com","message":"Hello, this is a test message."}
					"""))
			.andExpect(status().isCreated())
			.andExpect(jsonPath("$.status").value("received"));
	}

	@Test
	void healthIsUp() throws Exception {
		mvc.perform(get("/actuator/health")).andExpect(status().isOk()).andExpect(jsonPath("$.status").value("UP"));
	}

	@Test
	void swaggerApiDocsAreServed() throws Exception {
		mvc.perform(get("/v3/api-docs")).andExpect(status().isOk()).andExpect(jsonPath("$.info.title").value("Portfolio API"));
	}

}
