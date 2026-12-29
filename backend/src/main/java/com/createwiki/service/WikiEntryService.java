package com.createwiki.service;

import com.createwiki.dto.IngredientItem;
import com.createwiki.dto.StepItem;
import com.createwiki.dto.WikiEntryRequest;
import com.createwiki.dto.WikiEntryResponse;
import com.createwiki.model.EntryCategory;
import com.createwiki.model.EntryType;
import com.createwiki.model.WikiEntry;
import com.createwiki.repository.WikiEntryRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.text.Normalizer;
import java.util.Collections;
import java.util.List;
import java.util.Locale;

@Service
public class WikiEntryService {

    private static final TypeReference<List<StepItem>> STEPS_TYPE = new TypeReference<>() {};
    private static final TypeReference<List<IngredientItem>> INGREDIENTS_TYPE = new TypeReference<>() {};

    private final WikiEntryRepository repository;
    private final ObjectMapper objectMapper;

    public WikiEntryService(WikiEntryRepository repository, ObjectMapper objectMapper) {
        this.repository = repository;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public List<WikiEntryResponse> list(EntryType type, EntryCategory category, String q) {
        String query = (q == null || q.isBlank()) ? null : q.trim().toLowerCase(Locale.ROOT);
        return repository.findAllByOrderBySortOrderAscIdAsc().stream()
            .filter(e -> type == null || e.getType() == type)
            .filter(e -> category == null || e.getCategory() == category)
            .filter(e -> query == null || matchesQuery(e, query))
            .map(this::toResponse)
            .toList();
    }

    @Transactional(readOnly = true)
    public WikiEntryResponse getByIdOrSlug(String idOrSlug) {
        WikiEntry entry = resolveEntry(idOrSlug);
        return toResponse(entry);
    }

    @Transactional
    public WikiEntryResponse create(WikiEntryRequest request) {
        WikiEntry entry = new WikiEntry();
        String desiredSlug = slugify(
            (request.slug() != null && !request.slug().isBlank()) ? request.slug() : request.titleEn()
        );
        entry.setSlug(ensureUniqueSlug(desiredSlug, null));
        applyRequest(entry, request);
        WikiEntry saved = repository.save(entry);
        return toResponse(saved);
    }

    @Transactional
    public WikiEntryResponse update(Long id, WikiEntryRequest request) {
        WikiEntry entry = repository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Wiki entry not found"));

        if (request.slug() != null && !request.slug().isBlank()) {
            String desired = slugify(request.slug());
            if (!desired.isEmpty() && !desired.equals(entry.getSlug())) {
                entry.setSlug(ensureUniqueSlug(desired, entry.getId()));
            }
        }
        applyRequest(entry, request);
        WikiEntry saved = repository.save(entry);
        return toResponse(saved);
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Wiki entry not found");
        }
        repository.deleteById(id);
    }

    private WikiEntry resolveEntry(String idOrSlug) {
        if (idOrSlug != null && idOrSlug.chars().allMatch(Character::isDigit)) {
            try {
                Long id = Long.parseLong(idOrSlug);
                return repository.findById(id)
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Wiki entry not found"));
            } catch (NumberFormatException ignored) {
                // fall through to slug lookup
            }
        }
        return repository.findBySlug(idOrSlug)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Wiki entry not found"));
    }

    private void applyRequest(WikiEntry entry, WikiEntryRequest req) {
        entry.setType(req.type());
        entry.setCategory(req.category());
        entry.setTitleEn(req.titleEn().trim());
        entry.setTitleTh(req.titleTh().trim());
        entry.setTaglineEn(req.taglineEn().trim());
        entry.setTaglineTh(req.taglineTh().trim());
        entry.setEli5En(req.eli5En().trim());
        entry.setEli5Th(req.eli5Th().trim());
        entry.setFunFactEn(trimToNull(req.funFactEn()));
        entry.setFunFactTh(trimToNull(req.funFactTh()));
        entry.setStepsJson(writeJson(req.steps()));
        entry.setIngredientsJson(writeJson(req.ingredients()));
        entry.setMediaUrl(trimToNull(req.mediaUrl()));
        entry.setVisualKey(
            req.visualKey() != null && !req.visualKey().isBlank() ? req.visualKey().trim() : entry.getSlug()
        );
        entry.setAccentTone(
            req.accentTone() != null && !req.accentTone().isBlank() ? req.accentTone().trim() : defaultAccent(req.category())
        );
        entry.setSortOrder(req.sortOrder() != null ? req.sortOrder() : 100);
    }

    private boolean matchesQuery(WikiEntry e, String q) {
        return contains(e.getTitleEn(), q)
            || contains(e.getTitleTh(), q)
            || contains(e.getTaglineEn(), q)
            || contains(e.getTaglineTh(), q)
            || contains(e.getEli5En(), q)
            || contains(e.getEli5Th(), q)
            || contains(e.getSlug(), q);
    }

    private boolean contains(String field, String q) {
        return field != null && field.toLowerCase(Locale.ROOT).contains(q);
    }

    private String ensureUniqueSlug(String base, Long excludeId) {
        String root = base.isEmpty() ? "entry" : base;
        String candidate = root;
        int suffix = 2;
        while (true) {
            var existing = repository.findBySlug(candidate);
            if (existing.isEmpty() || (excludeId != null && existing.get().getId().equals(excludeId))) {
                return candidate;
            }
            candidate = root + "-" + suffix++;
        }
    }

    private String slugify(String raw) {
        String normalized = Normalizer.normalize(raw, Normalizer.Form.NFD)
            .replaceAll("\\p{M}", "")
            .toLowerCase(Locale.ROOT)
            .replaceAll("[^a-z0-9]+", "-")
            .replaceAll("^-+|-+$", "");
        if (normalized.length() > 110) {
            return normalized.substring(0, 110);
        }
        return normalized;
    }

    private String defaultAccent(EntryCategory category) {
        return switch (category) {
            case FLIGHT -> "vermilion";
            case PHYSICS -> "brass";
            case SENSORS -> "cyan";
            case OFFROAD -> "amber";
            case STARTER_FARM -> "emerald";
            case STARTER_BUILD -> "vermilion";
        };
    }

    private String trimToNull(String value) {
        if (value == null || value.isBlank()) {
            return null;
        }
        return value.trim();
    }

    private String writeJson(Object value) {
        try {
            return objectMapper.writeValueAsString(value == null ? Collections.emptyList() : value);
        } catch (JsonProcessingException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid structured list data");
        }
    }

    private <T> List<T> readJson(String json, TypeReference<List<T>> typeRef) {
        if (json == null || json.isBlank()) {
            return Collections.emptyList();
        }
        try {
            return objectMapper.readValue(json, typeRef);
        } catch (JsonProcessingException ex) {
            return Collections.emptyList();
        }
    }

    private WikiEntryResponse toResponse(WikiEntry e) {
        return new WikiEntryResponse(
            e.getId(),
            e.getSlug(),
            e.getType(),
            e.getCategory(),
            e.getTitleEn(),
            e.getTitleTh(),
            e.getTaglineEn(),
            e.getTaglineTh(),
            e.getEli5En(),
            e.getEli5Th(),
            e.getFunFactEn(),
            e.getFunFactTh(),
            readJson(e.getStepsJson(), STEPS_TYPE),
            readJson(e.getIngredientsJson(), INGREDIENTS_TYPE),
            e.getMediaUrl(),
            e.getVisualKey(),
            e.getAccentTone(),
            e.getSortOrder(),
            e.getUpdatedAt()
        );
    }
}
