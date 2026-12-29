package com.createwiki.config;

import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class PinRateLimiter {

    private static final int MAX_ATTEMPTS = 10;
    private static final long WINDOW_SECONDS = 300L;
    private static final int SWEEP_THRESHOLD = 2048;

    private final ConcurrentHashMap<String, Deque<Long>> attemptsByIp = new ConcurrentHashMap<>();

    public long retryAfterSeconds(String ip) {
        String key = normalizeIp(ip);
        Deque<Long> timestamps = attemptsByIp.get(key);
        if (timestamps == null) {
            return 0L;
        }
        long now = Instant.now().getEpochSecond();
        synchronized (timestamps) {
            prune(timestamps, now);
            if (timestamps.isEmpty()) {
                attemptsByIp.remove(key, timestamps);
                return 0L;
            }
            if (timestamps.size() < MAX_ATTEMPTS) {
                return 0L;
            }
            Long oldest = timestamps.peekFirst();
            if (oldest == null) {
                return 0L;
            }
            return Math.max(1L, WINDOW_SECONDS - (now - oldest));
        }
    }

    public void recordFailure(String ip) {
        long now = Instant.now().getEpochSecond();
        if (attemptsByIp.size() >= SWEEP_THRESHOLD) {
            sweepExpired(now);
        }
        String key = normalizeIp(ip);
        Deque<Long> timestamps = attemptsByIp.computeIfAbsent(key, k -> new ArrayDeque<>());
        synchronized (timestamps) {
            prune(timestamps, now);
            timestamps.addLast(now);
        }
    }

    public void clear(String ip) {
        attemptsByIp.remove(normalizeIp(ip));
    }

    private void sweepExpired(long now) {
        attemptsByIp.forEach((k, timestamps) -> {
            synchronized (timestamps) {
                prune(timestamps, now);
                if (timestamps.isEmpty()) {
                    attemptsByIp.remove(k, timestamps);
                }
            }
        });
    }

    private void prune(Deque<Long> timestamps, long now) {
        long cutoff = now - WINDOW_SECONDS;
        while (!timestamps.isEmpty() && timestamps.peekFirst() <= cutoff) {
            timestamps.pollFirst();
        }
    }

    private String normalizeIp(String ip) {
        return (ip == null || ip.isBlank()) ? "unknown" : ip.trim();
    }
}
