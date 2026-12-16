package com.sidikafirat.backend.dto;

public record SkillDto(
    Long id,
    String name,
    String category,
    String icon,
    int displayOrder,
    boolean visible
) {
}