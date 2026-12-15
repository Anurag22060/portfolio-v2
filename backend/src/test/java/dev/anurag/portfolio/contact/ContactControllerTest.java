package dev.anurag.portfolio.contact;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import dev.anurag.portfolio.common.RateLimitExceededException;

@WebMvcTest(ContactController.class)
class ContactControllerTest {

	@Autowired
	MockMvc mvc;

	@MockitoBean
	ContactService service;

	static final String VALID = """
			{"name":"Sam","email":"sam@example.com","message":"A message that is long enough."}""";

	@Test
	void validRequestIs201() throws Exception {
		mvc.perform(post("/api/v1/contact").contentType(MediaType.APPLICATION_JSON).content(VALID))
			.andExpect(status().isCreated())
			.andExpect(jsonPath("$.status").value("received"));
		verify(service).submit(any(ContactRequest.class), eq("127.0.0.1"));
	}

	@Test
	void invalidFieldsGive400WithFieldErrorsAndNoEcho() throws Exception {
		mvc.perform(post("/api/v1/contact").contentType(MediaType.APPLICATION_JSON)
			.content("""
					{"name":"","email":"not-an-email","message":"short"}"""))
			.andExpect(status().isBadRequest())
			.andExpect(jsonPath("$.errors.name").exists())
			.andExpect(jsonPath("$.errors.email").value("Email is not valid"))
			.andExpect(jsonPath("$.errors.message").exists());
		verifyNoInteractions(service);
	}

	@Test
	void malformedJsonIs400() throws Exception {
		mvc.perform(post("/api/v1/contact").contentType(MediaType.APPLICATION_JSON).content("{nope"))
			.andExpect(status().isBadRequest());
	}

	@Test
	void rateLimitIs429WithRetryAfter() throws Exception {
		doThrow(new RateLimitExceededException(120)).when(service).submit(any(), any());
		mvc.perform(post("/api/v1/contact").contentType(MediaType.APPLICATION_JSON).content(VALID))
			.andExpect(status().isTooManyRequests())
			.andExpect(header().string("Retry-After", "120"));
	}

	@Test
	void unexpectedErrorIs500WithoutLeakingDetails() throws Exception {
		doThrow(new IllegalStateException("db password is hunter2")).when(service).submit(any(), any());
		mvc.perform(post("/api/v1/contact").contentType(MediaType.APPLICATION_JSON).content(VALID))
			.andExpect(status().isInternalServerError())
			.andExpect(jsonPath("$.detail").value("Something went wrong on our side."));
	}

}
