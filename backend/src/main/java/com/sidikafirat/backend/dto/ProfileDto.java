package com.sidikafirat.backend.dto;

public record ProfileDto(
    Long id,
    String name,
    String title,
    String university
) {
}