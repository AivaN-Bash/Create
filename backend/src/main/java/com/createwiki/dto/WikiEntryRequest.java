package com.createwiki.dto;

import com.createwiki.model.EntryCategory;
import com.createwiki.model.EntryType;
import jakarta.validation.Valid;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;
import java.util.Locale;

public record WikiEntryRequest(
    @Size(max = 120) String slug,
    @NotNull EntryType type,
    @NotNull EntryCategory category,
    @NotBlank @Size(max = 160) String titleEn,
    @NotBlank @Size(max = 160) String titleTh,
    @NotBlank @Size(max = 260) String taglineEn,
    @NotBlank @Size(max = 260) String taglineTh,
    @NotBlank @Size(max = 4000) String eli5En,
    @NotBlank @Size(max = 4000) String eli5Th,
    @Size(max = 500) String funFactEn,
    @Size(max = 500) String funFactTh,
    @NotNull @Size(max = 20) List<@Valid StepItem> steps,
    @NotNull @Size(max = 30) List<@Valid IngredientItem> ingredients,
    @Size(max = 512) String mediaUrl,
    @Size(max = 80) String visualKey,
    @Size(max = 32) String accentTone,
    Integer sortOrder
) {
    @AssertTrue(message = "mediaUrl must be blank, a /uploads/ path, or an http(s) URL")
    public boolean isMediaUrlSafe() {
        if (mediaUrl == null || mediaUrl.isBlank()) {
            return true;
        }
        String trimmed = mediaUrl.trim();
        String lower = trimmed.toLowerCase(Locale.ROOT);
        if (lower.startsWith("javascript:") || lower.startsWith("data:") || lower.startsWith("vbscript:")) {
            return false;
        }
        if (trimmed.contains("..") || trimmed.contains("\\") || lower.contains("%2e")) {
            return false;
        }
        return trimmed.startsWith("/uploads/")
            || lower.startsWith("https://")
            || lower.startsWith("http://");
    }

    @AssertTrue(message = "category does not match entry type")
    public boolean isCategoryMatchingType() {
        if (type == null || category == null) {
            return true;
        }
        return switch (type) {
            case FARM -> category == EntryCategory.STARTER_FARM;
            case BUILD -> category == EntryCategory.STARTER_BUILD;
            case BLOCK -> category == EntryCategory.FLIGHT
                || category == EntryCategory.PHYSICS
                || category == EntryCategory.SENSORS
                || category == EntryCategory.OFFROAD;
        };
    }
}
