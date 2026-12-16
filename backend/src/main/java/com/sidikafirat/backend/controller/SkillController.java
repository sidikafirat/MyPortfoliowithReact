package com.sidikafirat.backend.controller;

import com.sidikafirat.backend.dto.SkillDto;
import com.sidikafirat.backend.dto.SkillRequest;
import com.sidikafirat.backend.service.SkillService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class SkillController {

    private final SkillService skillService;

    public SkillController(SkillService skillService) {
        this.skillService = skillService;
    }

    @GetMapping("/skills")
    public List<SkillDto> getVisibleSkills() {
        return skillService.getVisibleSkills();
    }

    @GetMapping("/admin/skills")
    public List<SkillDto> getAllSkills() {
        return skillService.getAllSkills();
    }

    @PostMapping("/admin/skills")
    @ResponseStatus(HttpStatus.CREATED)
    public SkillDto createSkill(
            @Valid @RequestBody SkillRequest request) {

        return skillService.createSkill(request);
    }

    @PutMapping("/admin/skills/{id}")
    public SkillDto updateSkill(
            @PathVariable Long id,
            @Valid @RequestBody SkillRequest request) {

        return skillService.updateSkill(id, request);
    }

    @DeleteMapping("/admin/skills/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteSkill(@PathVariable Long id) {

        skillService.deleteSkill(id);
    }
}