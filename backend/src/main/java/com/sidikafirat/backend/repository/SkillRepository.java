package com.sidikafirat.backend.repository;

import com.sidikafirat.backend.entity.Skill;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SkillRepository
        extends JpaRepository<Skill, Long> {

    List<Skill> findAllByOrderByDisplayOrderAscIdAsc();

    List<Skill> findByVisibleTrueOrderByDisplayOrderAscIdAsc();
}