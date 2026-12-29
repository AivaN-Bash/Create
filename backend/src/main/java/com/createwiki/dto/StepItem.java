package com.createwiki.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record StepItem(
    @NotBlank @Size(max = 300) String en,
    @NotBlank @Size(max = 300) String th
) {}
