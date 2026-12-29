package com.createwiki.repository;

import com.createwiki.model.WikiEntry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface WikiEntryRepository extends JpaRepository<WikiEntry, Long> {
    Optional<WikiEntry> findBySlug(String slug);
    boolean existsBySlug(String slug);
    List<WikiEntry> findAllByOrderBySortOrderAscIdAsc();
}
