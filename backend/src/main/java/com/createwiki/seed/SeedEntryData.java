package com.createwiki.seed;

import com.createwiki.dto.IngredientItem;
import com.createwiki.dto.StepItem;
import com.createwiki.model.EntryCategory;
import com.createwiki.model.EntryType;

import java.util.List;

record SeedEntryData(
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
    String visualKey,
    String accentTone,
    int sortOrder
) {
    static StepItem step(String en, String th) {
        return new StepItem(en, th);
    }

    static IngredientItem ing(String en, String th, String qty) {
        return new IngredientItem(en, th, qty);
    }
}
