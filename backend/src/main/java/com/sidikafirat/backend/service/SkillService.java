package com.sidikafirat.backend.service;

import com.sidikafirat.backend.dto.SkillDto;
import com.sidikafirat.backend.dto.SkillRequest;
import com.sidikafirat.backend.entity.Skill;
import com.sidikafirat.backend.repository.SkillRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class SkillService {

    private final SkillRepository skillRepository;

    public SkillService(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    public List<SkillDto> getVisibleSkills() {

        return skillRepository
            .findByVisibleTrueOrderByDisplayOrderAscIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    public List<SkillDto> getAllSkills() {

        return skillRepository
            .findAllByOrderByDisplayOrderAscIdAsc()
            .stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional
    public SkillDto createSkill(SkillRequest request) {

        Skill skill = new Skill();
        applyRequest(skill, request);

        return toDto(skillRepository.save(skill));
    }

    @Transactional
    public SkillDto updateSkill(Long id, SkillRequest request) {

        Skill skill = findSkill(id);
        applyRequest(skill, request);

        return toDto(skillRepository.save(skill));
    }

    @Transactional
    public void deleteSkill(Long id) {

        Skill skill = findSkill(id);
        skillRepository.delete(skill);
    }

    private Skill findSkill(Long id) {

        return skillRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Skill not found"
            ));
    }

    private void applyRequest(Skill skill, SkillRequest request) {

        skill.setName(request.name());
        skill.setCategory(request.category());
        skill.setIcon(request.icon());
        skill.setDisplayOrder(request.displayOrder());
        skill.setVisible(request.visible());
    }

    private SkillDto toDto(Skill skill) {

        return new SkillDto(
            skill.getId(),
            skill.getName(),
            skill.getCategory(),
            skill.getIcon(),
            skill.getDisplayOrder(),
            skill.isVisible()
        );
    }
}