package com.createwiki.controller;

import com.createwiki.config.AdminPinInterceptor;
import com.createwiki.config.PinRateLimiter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminAuthController {

    public record PinVerifyRequest(String pin) {}

    private final AdminPinInterceptor pinInterceptor;
    private final PinRateLimiter rateLimiter;

    public AdminAuthController(AdminPinInterceptor pinInterceptor, PinRateLimiter rateLimiter) {
        this.pinInterceptor = pinInterceptor;
        this.rateLimiter = rateLimiter;
    }

    @PostMapping("/verify")
    public Map<String, Boolean> verify(
        @RequestBody(required = false) PinVerifyRequest body,
        HttpServletRequest request,
        HttpServletResponse response
    ) {
        String clientIp = request.getRemoteAddr();
        long retryAfter = rateLimiter.retryAfterSeconds(clientIp);
        if (retryAfter > 0) {
            response.setHeader("Retry-After", String.valueOf(retryAfter));
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Too many failed PIN attempts. Please wait.");
        }

        String pin = body == null ? null : body.pin();
        if (!pinInterceptor.verifyPin(pin)) {
            rateLimiter.recordFailure(clientIp);
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid admin PIN");
        }

        rateLimiter.clear(clientIp);
        return Map.of("valid", true);
    }
}
