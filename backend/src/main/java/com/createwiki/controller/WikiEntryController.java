package com.createwiki.controller;

import com.createwiki.dto.WikiEntryRequest;
import com.createwiki.dto.WikiEntryResponse;
import com.createwiki.model.EntryCategory;
import com.createwiki.model.EntryType;
import com.createwiki.service.WikiEntryService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/entries")
public class WikiEntryController {

    private final WikiEntryService service;

    public WikiEntryController(WikiEntryService service) {
        this.service = service;
    }

    @GetMapping
    public List<WikiEntryResponse> list(
        @RequestParam(required = false) EntryType type,
        @RequestParam(required = false) EntryCategory category,
        @RequestParam(required = false) String q
    ) {
        return service.list(type, category, q);
    }

    @GetMapping("/{idOrSlug}")
    public WikiEntryResponse getOne(@PathVariable String idOrSlug) {
        return service.getByIdOrSlug(idOrSlug);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public WikiEntryResponse create(@Valid @RequestBody WikiEntryRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public WikiEntryResponse update(@PathVariable Long id, @Valid @RequestBody WikiEntryRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
