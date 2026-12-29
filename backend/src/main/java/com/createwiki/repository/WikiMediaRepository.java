package com.createwiki.repository;

import com.createwiki.model.WikiMedia;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WikiMediaRepository extends JpaRepository<WikiMedia, String> {
}
