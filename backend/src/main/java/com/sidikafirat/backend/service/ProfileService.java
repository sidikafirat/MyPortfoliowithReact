package com.sidikafirat.backend.service;

import com.sidikafirat.backend.dto.ProfileDto;
import com.sidikafirat.backend.entity.Profile;
import com.sidikafirat.backend.repository.ProfileRepository;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.sidikafirat.backend.dto.ProfileUpdateRequest;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;

    public ProfileService(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    public ProfileDto getProfile() {

        Profile profile = profileRepository
            .findFirstByOrderByIdAsc()
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Profile not found"
            ));

        return new ProfileDto(
            profile.getId(),
            profile.getName(),
            profile.getTitle(),
            profile.getUniversity()
        );
    }

    @Transactional
public ProfileDto updateProfile(ProfileUpdateRequest request) {

    Profile profile = profileRepository
        .findFirstByOrderByIdAsc()
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND, "Profile not found"
        ));

    profile.setName(request.name());
    profile.setTitle(request.title());
    profile.setUniversity(request.university());

    Profile updatedProfile = profileRepository.save(profile);

    return new ProfileDto(
        updatedProfile.getId(),
        updatedProfile.getName(),
        updatedProfile.getTitle(),
        updatedProfile.getUniversity()
    );
}
}
