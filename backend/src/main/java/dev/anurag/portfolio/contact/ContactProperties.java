package dev.anurag.portfolio.contact;

import java.time.Duration;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.bind.DefaultValue;

/**
 * @param perClientMax  submissions allowed per client address within the window
 * @param globalMax     submissions allowed across all clients within the window (caps abuse
 *                      if the client address can be spoofed)
 * @param notifyTo      address that receives an email per message; blank disables email
 */
@ConfigurationProperties("portfolio.contact")
public record ContactProperties(@DefaultValue("5") int perClientMax, @DefaultValue("50") int globalMax,
		@DefaultValue("1h") Duration window, String notifyTo) {
}
