package com.hireflow.repository;

import com.hireflow.entity.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long> {

    // =========================================================
    // SEARCH JOBS
    // =========================================================

    Page<Job>
    findByTitleContainingIgnoreCaseOrSkillsContainingIgnoreCaseOrLocationContainingIgnoreCase(
            String title,
            String skills,
            String location,
            Pageable pageable
    );


    // =========================================================
    // RECRUITER JOBS
    // =========================================================

    Page<Job> findByRecruiterId(
            Long recruiterId,
            Pageable pageable
    );


    // =========================================================
    // GET RECRUITER JOBS WITHOUT PAGINATION
    // =========================================================

    List<Job> findByRecruiterIdOrderByCreatedAtDesc(
            Long recruiterId
    );


    // =========================================================
    // SEARCH RECRUITER JOBS
    // =========================================================

    Page<Job>
    findByRecruiterIdAndTitleContainingIgnoreCase(
            Long recruiterId,
            String title,
            Pageable pageable
    );


    // =========================================================
    // LOCATION SEARCH
    // =========================================================

    Page<Job> findByLocationContainingIgnoreCase(
            String location,
            Pageable pageable
    );


    // =========================================================
    // TITLE SEARCH
    // =========================================================

    Page<Job> findByTitleContainingIgnoreCase(
            String title,
            Pageable pageable
    );


    // =========================================================
    // SKILLS SEARCH
    // =========================================================

    Page<Job> findBySkillsContainingIgnoreCase(
            String skills,
            Pageable pageable
    );


    // =========================================================
    // COMPANY SEARCH
    // =========================================================

    Page<Job> findByCompanyContainingIgnoreCase(
            String company,
            Pageable pageable
    );


    // =========================================================
    // COUNT JOBS BY RECRUITER
    // =========================================================

    long countByRecruiterId(
            Long recruiterId
    );


    // =========================================================
    // CHECK RECRUITER HAS JOB
    // =========================================================

    boolean existsByIdAndRecruiterId(
            Long jobId,
            Long recruiterId
    );


    // =========================================================
    // DELETE RECRUITER JOBS
    // =========================================================

    void deleteByRecruiterId(
            Long recruiterId
    );
}