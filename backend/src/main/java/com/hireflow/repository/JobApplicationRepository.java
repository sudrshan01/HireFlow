package com.hireflow.repository;

import com.hireflow.entity.ApplicationStatus;
import com.hireflow.entity.JobApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobApplicationRepository
        extends JpaRepository<JobApplication, Long> {


    // =========================================================
    // CHECK DUPLICATE APPLICATION
    // =========================================================

    boolean existsByJobIdAndCandidateId(
            Long jobId,
            Long candidateId
    );


    // =========================================================
    // CANDIDATE APPLICATIONS
    // =========================================================

    List<JobApplication>
    findByCandidateIdOrderByAppliedAtDesc(
            Long candidateId
    );


    // =========================================================
    // CANDIDATE APPLICATIONS - PAGINATION
    // =========================================================

    Page<JobApplication>
    findByCandidateIdOrderByAppliedAtDesc(
            Long candidateId,
            Pageable pageable
    );


    // =========================================================
    // RECRUITER APPLICATIONS
    // =========================================================

    List<JobApplication>
    findByJobRecruiterIdOrderByAppliedAtDesc(
            Long recruiterId
    );


    // =========================================================
    // RECRUITER APPLICATIONS - PAGINATION
    // =========================================================

    Page<JobApplication>
    findByJobRecruiterIdOrderByAppliedAtDesc(
            Long recruiterId,
            Pageable pageable
    );


    // =========================================================
    // APPLICATIONS FOR ONE JOB
    // =========================================================

    List<JobApplication>
    findByJobIdOrderByAppliedAtDesc(
            Long jobId
    );


    // =========================================================
    // APPLICATIONS FOR ONE JOB - PAGINATION
    // =========================================================

    Page<JobApplication>
    findByJobIdOrderByAppliedAtDesc(
            Long jobId,
            Pageable pageable
    );


    // =========================================================
    // FIND APPLICATION BY JOB AND CANDIDATE
    // =========================================================

    java.util.Optional<JobApplication>
    findByJobIdAndCandidateId(
            Long jobId,
            Long candidateId
    );


    // =========================================================
    // FIND APPLICATIONS BY STATUS
    // =========================================================

    List<JobApplication>
    findByStatusOrderByAppliedAtDesc(
            ApplicationStatus status
    );


    // =========================================================
    // CANDIDATE APPLICATIONS BY STATUS
    // =========================================================

    List<JobApplication>
    findByCandidateIdAndStatusOrderByAppliedAtDesc(
            Long candidateId,
            ApplicationStatus status
    );


    // =========================================================
    // RECRUITER APPLICATIONS BY STATUS
    // =========================================================

    List<JobApplication>
    findByJobRecruiterIdAndStatusOrderByAppliedAtDesc(
            Long recruiterId,
            ApplicationStatus status
    );


    // =========================================================
    // COUNT APPLICATIONS
    // =========================================================

    long countByCandidateId(
            Long candidateId
    );


    long countByJobId(
            Long jobId
    );


    long countByJobRecruiterId(
            Long recruiterId
    );


    // =========================================================
    // COUNT BY STATUS
    // =========================================================

    long countByStatus(
            ApplicationStatus status
    );


    // =========================================================
    // COUNT CANDIDATE APPLICATIONS BY STATUS
    // =========================================================

    long countByCandidateIdAndStatus(
            Long candidateId,
            ApplicationStatus status
    );


    // =========================================================
    // COUNT RECRUITER APPLICATIONS BY STATUS
    // =========================================================

    long countByJobRecruiterIdAndStatus(
            Long recruiterId,
            ApplicationStatus status
    );


    // =========================================================
    // CHECK APPLICATION
    // =========================================================

    boolean existsByIdAndCandidateId(
            Long applicationId,
            Long candidateId
    );


    boolean existsByIdAndJobRecruiterId(
            Long applicationId,
            Long recruiterId
    );
}