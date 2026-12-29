package com.createwiki.dto;

import com.createwiki.model.EntryCategory;
import com.createwiki.model.EntryType;

import java.time.Instant;
import java.util.List;

public record WikiEntryResponse(
    Long id,
    String slug,
    EntryType type,
    EntryCategory category,
    String titleEn,
    String titleTh,
    String taglineEn,
    String taglineTh,
    String eli5En,
    String eli5Th,
    String funFactEn,
    String funFactTh,
    List<StepItem> steps,
    List<IngredientItem> ingredients,
    String mediaUrl,
    String visualKey,
    String accentTone,
    Integer sortOrder,
    Instant updatedAt
) {}
