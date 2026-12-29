package com.createwiki.config;

import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import javax.sql.DataSource;
import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

@Configuration
public class DataSourceConfig {

    @Bean
    public DataSource dataSource(
        @Value("${spring.datasource.url}") String defaultUrl,
        @Value("${spring.datasource.driverClassName}") String defaultDriver,
        @Value("${spring.datasource.username}") String defaultUsername,
        @Value("${spring.datasource.password}") String defaultPassword
    ) {
        String envUrl = firstNonBlank(System.getenv("DATABASE_URL"), System.getenv("POSTGRES_URL"));
        if (envUrl != null) {
            return buildPostgresDataSource(envUrl);
        }

        HikariConfig config = new HikariConfig();
        config.setJdbcUrl(defaultUrl);
        config.setDriverClassName(defaultDriver);
        config.setUsername(defaultUsername);
        config.setPassword(defaultPassword);
        return new HikariDataSource(config);
    }

    private DataSource buildPostgresDataSource(String rawUrl) {
        HikariConfig config = new HikariConfig();
        config.setDriverClassName("org.postgresql.Driver");
        // Serverless Neon-friendly pool bounds
        config.setMaximumPoolSize(5);
        config.setMinimumIdle(0);
        config.setIdleTimeout(60_000);
        config.setMaxLifetime(300_000);
        config.setConnectionTimeout(20_000);

        String trimmed = rawUrl.trim();
        if (trimmed.startsWith("jdbc:")) {
            config.setJdbcUrl(trimmed);
            String user = System.getenv("DATABASE_USERNAME");
            String pass = System.getenv("DATABASE_PASSWORD");
            if (user != null && !user.isBlank()) {
                config.setUsername(user);
            }
            if (pass != null) {
                config.setPassword(pass);
            }
            return new HikariDataSource(config);
        }

        URI uri = URI.create(trimmed);
        String userInfo = uri.getRawUserInfo();
        if (userInfo != null && !userInfo.isEmpty()) {
            int sep = userInfo.indexOf(':');
            if (sep >= 0) {
                config.setUsername(URLDecoder.decode(userInfo.substring(0, sep), StandardCharsets.UTF_8));
                config.setPassword(URLDecoder.decode(userInfo.substring(sep + 1), StandardCharsets.UTF_8));
            } else {
                config.setUsername(URLDecoder.decode(userInfo, StandardCharsets.UTF_8));
            }
        }

        StringBuilder jdbc = new StringBuilder("jdbc:postgresql://").append(uri.getHost());
        if (uri.getPort() > 0) {
            jdbc.append(':').append(uri.getPort());
        }
        jdbc.append(uri.getRawPath() == null || uri.getRawPath().isEmpty() ? "/neondb" : uri.getRawPath());

        String normalizedQuery = normalizeNeonJdbcQuery(uri.getRawQuery());
        if (!normalizedQuery.isEmpty()) {
            jdbc.append('?').append(normalizedQuery);
        }
        config.setJdbcUrl(jdbc.toString());
        return new HikariDataSource(config);
    }

    private String normalizeNeonJdbcQuery(String rawQuery) {
        List<String> params = new ArrayList<>();
        boolean hasSslMode = false;
        boolean hasPrepareThreshold = false;

        if (rawQuery != null && !rawQuery.isBlank()) {
            for (String part : rawQuery.split("&")) {
                if (part.isBlank()) continue;
                int eq = part.indexOf('=');
                String key = eq >= 0 ? part.substring(0, eq) : part;
                String val = eq >= 0 ? part.substring(eq + 1) : "";

                // pgjdbc uses camelCase channelBinding and rejects libpq-only params on some versions
                if ("channel_binding".equalsIgnoreCase(key)) {
                    params.add("channelBinding=" + val);
                    continue;
                }
                if ("sslmode".equalsIgnoreCase(key)) {
                    hasSslMode = true;
                } else if ("prepareThreshold".equalsIgnoreCase(key)) {
                    hasPrepareThreshold = true;
                }
                params.add(part);
            }
        }

        if (!hasSslMode) {
            params.add("sslmode=require");
        }
        // Required for Neon PgBouncer transaction pooling compatibility with Hibernate
        if (!hasPrepareThreshold) {
            params.add("prepareThreshold=0");
        }
        return String.join("&", params);
    }

    private String firstNonBlank(String a, String b) {
        if (a != null && !a.isBlank()) return a;
        if (b != null && !b.isBlank()) return b;
        return null;
    }
}
