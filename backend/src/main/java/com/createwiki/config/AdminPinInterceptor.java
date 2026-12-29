package com.createwiki.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;

@Component
public class AdminPinInterceptor implements HandlerInterceptor {

    public static final String PIN_HEADER = "X-Admin-Pin";
    private final byte[] expectedPinBytes;
    private final PinRateLimiter rateLimiter;

    public AdminPinInterceptor(
        @Value("${app.admin.pin:1234}") String configuredPin,
        PinRateLimiter rateLimiter
    ) {
        this.expectedPinBytes = configuredPin.getBytes(StandardCharsets.UTF_8);
        this.rateLimiter = rateLimiter;
    }

    public boolean verifyPin(String candidate) {
        if (candidate == null || candidate.isEmpty()) {
            return false;
        }
        return MessageDigest.isEqual(candidate.getBytes(StandardCharsets.UTF_8), expectedPinBytes);
    }

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws IOException {
        String method = request.getMethod();
        if ("GET".equalsIgnoreCase(method) || "OPTIONS".equalsIgnoreCase(method) || "HEAD".equalsIgnoreCase(method)) {
            return true;
        }

        String clientIp = request.getRemoteAddr();
        long retryAfter = rateLimiter.retryAfterSeconds(clientIp);
        if (retryAfter > 0) {
            writeJsonError(response, 429, "TOO_MANY_REQUESTS", "Too many failed PIN attempts. Try again later.", retryAfter);
            return false;
        }

        String providedPin = request.getHeader(PIN_HEADER);
        if (verifyPin(providedPin)) {
            rateLimiter.clear(clientIp);
            return true;
        }

        rateLimiter.recordFailure(clientIp);
        writeJsonError(response, HttpServletResponse.SC_UNAUTHORIZED, "UNAUTHORIZED", "Invalid or missing admin PIN", 0);
        return false;
    }

    private void writeJsonError(
        HttpServletResponse response,
        int status,
        String code,
        String message,
        long retryAfterSeconds
    ) throws IOException {
        response.setStatus(status);
        if (retryAfterSeconds > 0) {
            response.setHeader("Retry-After", String.valueOf(retryAfterSeconds));
        }
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setCharacterEncoding(StandardCharsets.UTF_8.name());
        response.getWriter().write("{\"error\":\"" + code + "\",\"message\":\"" + message + "\"}");
    }
}
