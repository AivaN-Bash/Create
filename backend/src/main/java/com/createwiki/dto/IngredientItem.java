package com.createwiki.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record IngredientItem(
    @NotBlank @Size(max = 120) String nameEn,
    @NotBlank @Size(max = 120) String nameTh,
    @NotBlank @Size(max = 40) String qty
) {}
