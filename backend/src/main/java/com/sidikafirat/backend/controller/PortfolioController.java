package com.sidikafirat.backend.controller;

import com.sidikafirat.backend.dto.ProfileDto;
import com.sidikafirat.backend.service.ProfileService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import com.sidikafirat.backend.dto.ProfileUpdateRequest;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
public class PortfolioController {

    private final ProfileService profileService;

    public PortfolioController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping("/api/health")
    public String healthCheck() {
        return "Portfolio API is running!";
    }

    @GetMapping("/api/profile")
    public ProfileDto getProfile() {
        return profileService.getProfile();
    }

    @PutMapping("/api/admin/profile")
public ProfileDto updateProfile(
        @Valid @RequestBody ProfileUpdateRequest request) {

    return profileService.updateProfile(request);
}
}