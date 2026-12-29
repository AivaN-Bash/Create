package com.createwiki.seed;

import com.createwiki.model.WikiEntry;
import com.createwiki.repository.WikiEntryRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class WikiSeedRunner implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(WikiSeedRunner.class);

    private final WikiEntryRepository repository;
    private final ObjectMapper objectMapper;

    public WikiSeedRunner(WikiEntryRepository repository, ObjectMapper objectMapper) {
        this.repository = repository;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(ApplicationArguments args) {
        long existing = repository.count();
        if (existing > 0) {
            log.info("Wiki catalog already initialized ({} entries); skipping seed.", existing);
            return;
        }

        List<SeedEntryData> all = new ArrayList<>();
        all.addAll(SeedCatalogPart1.entries());
        all.addAll(SeedCatalogPart2.entries());

        int inserted = 0;
        for (SeedEntryData data : all) {
            if (repository.existsBySlug(data.slug())) {
                continue;
            }
            WikiEntry entry = new WikiEntry();
            entry.setSlug(data.slug());
            entry.setType(data.type());
            entry.setCategory(data.category());
            entry.setTitleEn(data.titleEn());
            entry.setTitleTh(data.titleTh());
            entry.setTaglineEn(data.taglineEn());
            entry.setTaglineTh(data.taglineTh());
            entry.setEli5En(data.eli5En());
            entry.setEli5Th(data.eli5Th());
            entry.setFunFactEn(data.funFactEn());
            entry.setFunFactTh(data.funFactTh());
            entry.setStepsJson(toJson(data.steps()));
            entry.setIngredientsJson(toJson(data.ingredients()));
            entry.setMediaUrl(null);
            entry.setVisualKey(data.visualKey());
            entry.setAccentTone(data.accentTone());
            entry.setSortOrder(data.sortOrder());
            try {
                repository.saveAndFlush(entry);
                inserted++;
            } catch (DataIntegrityViolationException ex) {
                log.info("Concurrent cold-start seed already inserted '{}'; continuing.", data.slug());
            }
        }

        log.info("Wiki seed check complete: inserted {} new entries (total in catalog: {})", inserted, repository.count());
    }

    private String toJson(Object obj) {
        try {
            return objectMapper.writeValueAsString(obj);
        } catch (JsonProcessingException ex) {
            throw new IllegalStateException("Failed to serialize seed data", ex);
        }
    }
}
