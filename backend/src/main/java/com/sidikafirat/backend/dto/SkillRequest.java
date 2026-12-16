package com.sidikafirat.backend.dto;

import jakarta.validation.constraints.*;

public record SkillRequest(

    @NotBlank
    @Size(max = 100)
    String name,

    @NotBlank
    @Size(max = 100)
    String category,

    @Size(max = 100)
    String icon,

    @NotNull
    @Min(0)
    Integer displayOrder,

    @NotNull
    Boolean visible

) {
}