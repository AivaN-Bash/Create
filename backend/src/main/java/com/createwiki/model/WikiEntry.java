package com.createwiki.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(
    name = "wiki_entries",
    indexes = {
        @Index(name = "idx_wiki_type_category", columnList = "type, category"),
        @Index(name = "idx_wiki_sort_order", columnList = "sort_order")
    }
)
public class WikiEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 120)
    private String slug;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 16)
    private EntryType type;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 32)
    private EntryCategory category;

    @Column(name = "title_en", nullable = false, length = 160)
    private String titleEn;

    @Column(name = "title_th", nullable = false, length = 160)
    private String titleTh;

    @Column(name = "tagline_en", nullable = false, length = 260)
    private String taglineEn;

    @Column(name = "tagline_th", nullable = false, length = 260)
    private String taglineTh;

    @Column(name = "eli5_en", nullable = false, columnDefinition = "TEXT")
    private String eli5En;

    @Column(name = "eli5_th", nullable = false, columnDefinition = "TEXT")
    private String eli5Th;

    @Column(name = "fun_fact_en", length = 500)
    private String funFactEn;

    @Column(name = "fun_fact_th", length = 500)
    private String funFactTh;

    @Column(name = "steps_json", nullable = false, columnDefinition = "TEXT")
    private String stepsJson;

    @Column(name = "ingredients_json", nullable = false, columnDefinition = "TEXT")
    private String ingredientsJson;

    @Column(name = "media_url", length = 512)
    private String mediaUrl;

    @Column(name = "visual_key", nullable = false, length = 80)
    private String visualKey;

    @Column(name = "accent_tone", nullable = false, length = 32)
    private String accentTone;

    @Column(name = "sort_order", nullable = false)
    private Integer sortOrder = 0;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    @PreUpdate
    void touch() {
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }

    public EntryType getType() { return type; }
    public void setType(EntryType type) { this.type = type; }

    public EntryCategory getCategory() { return category; }
    public void setCategory(EntryCategory category) { this.category = category; }

    public String getTitleEn() { return titleEn; }
    public void setTitleEn(String titleEn) { this.titleEn = titleEn; }

    public String getTitleTh() { return titleTh; }
    public void setTitleTh(String titleTh) { this.titleTh = titleTh; }

    public String getTaglineEn() { return taglineEn; }
    public void setTaglineEn(String taglineEn) { this.taglineEn = taglineEn; }

    public String getTaglineTh() { return taglineTh; }
    public void setTaglineTh(String taglineTh) { this.taglineTh = taglineTh; }

    public String getEli5En() { return eli5En; }
    public void setEli5En(String eli5En) { this.eli5En = eli5En; }

    public String getEli5Th() { return eli5Th; }
    public void setEli5Th(String eli5Th) { this.eli5Th = eli5Th; }

    public String getFunFactEn() { return funFactEn; }
    public void setFunFactEn(String funFactEn) { this.funFactEn = funFactEn; }

    public String getFunFactTh() { return funFactTh; }
    public void setFunFactTh(String funFactTh) { this.funFactTh = funFactTh; }

    public String getStepsJson() { return stepsJson; }
    public void setStepsJson(String stepsJson) { this.stepsJson = stepsJson; }

    public String getIngredientsJson() { return ingredientsJson; }
    public void setIngredientsJson(String ingredientsJson) { this.ingredientsJson = ingredientsJson; }

    public String getMediaUrl() { return mediaUrl; }
    public void setMediaUrl(String mediaUrl) { this.mediaUrl = mediaUrl; }

    public String getVisualKey() { return visualKey; }
    public void setVisualKey(String visualKey) { this.visualKey = visualKey; }

    public String getAccentTone() { return accentTone; }
    public void setAccentTone(String accentTone) { this.accentTone = accentTone; }

    public Integer getSortOrder() { return sortOrder; }
    public void setSortOrder(Integer sortOrder) { this.sortOrder = sortOrder; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
