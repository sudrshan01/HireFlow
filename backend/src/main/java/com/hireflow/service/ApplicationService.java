package com.hireflow.service;

import com.hireflow.dto.ApplicationRequest;
import com.hireflow.dto.ApplicationResponse;
import com.hireflow.entity.ApplicationStatus;
import com.hireflow.entity.Job;
import com.hireflow.entity.JobApplication;
import com.hireflow.entity.User;
import com.hireflow.exception.ResourceNotFoundException;
import com.hireflow.repository.JobApplicationRepository;
import com.hireflow.repository.JobRepository;
import com.hireflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;


    // =========================================================
    // APPLY FOR JOB
    // =========================================================

    public ApplicationResponse apply(
            Long jobId,
            String email,
            ApplicationRequest request
    ) {

        Job job = getJob(jobId);
        User candidate = getUser(email);

        if (applicationRepository.existsByJobIdAndCandidateId(
                jobId,
                candidate.getId()
        )) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "You have already applied for this job"
            );
        }

        JobApplication application =
                new JobApplication();

        application.setJob(job);
        application.setCandidate(candidate);

        if (request != null) {
            application.setCoverLetter(
                    request.coverLetter()
            );
        }

        application.setStatus(
                ApplicationStatus.APPLIED
        );

        return toResponse(
                applicationRepository.save(application)
        );
    }


    // =========================================================
    // CANDIDATE APPLICATIONS
    // =========================================================

    @Transactional(readOnly = true)
    public List<ApplicationResponse> candidateApplications(
            String email
    ) {

        User candidate = getUser(email);

        return applicationRepository
                .findByCandidateIdOrderByAppliedAtDesc(
                        candidate.getId()
                )
                .stream()
                .map(this::toResponse)
                .toList();
    }


    // =========================================================
    // RECRUITER APPLICATIONS
    // =========================================================

    @Transactional(readOnly = true)
    public List<ApplicationResponse> recruiterApplications(
            String email
    ) {

        User recruiter = getUser(email);

        return applicationRepository
                .findByJobRecruiterIdOrderByAppliedAtDesc(
                        recruiter.getId()
                )
                .stream()
                .map(this::toResponse)
                .toList();
    }


    // =========================================================
    // ALL APPLICATIONS - ADMIN
    // =========================================================

    @Transactional(readOnly = true)
    public List<ApplicationResponse> all() {

        return applicationRepository
                .findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }


    // =========================================================
    // UPDATE STATUS
    // =========================================================

    public ApplicationResponse updateStatus(
            Long id,
            ApplicationStatus status,
            String email,
            boolean admin
    ) {

        JobApplication application =
                getEntity(id);

        if (status == null) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Application status is required"
            );
        }

        if (!admin &&
                (email == null ||
                        !application.getJob()
                                .getRecruiter()
                                .getEmail()
                                .equalsIgnoreCase(email))) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to update this application"
            );
        }

        application.setStatus(status);

        return toResponse(
                applicationRepository.save(application)
        );
    }


    // =========================================================
    // WITHDRAW APPLICATION
    // =========================================================

    public void deleteByCandidate(
            Long id,
            String email
    ) {

        JobApplication application =
                getEntity(id);

        if (!application.getCandidate()
                .getEmail()
                .equalsIgnoreCase(email)) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You can only withdraw your own application"
            );
        }

        if (application.getStatus()
                != ApplicationStatus.APPLIED) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Application can only be withdrawn while status is APPLIED"
            );
        }

        applicationRepository.delete(application);
    }


    // =========================================================
    // ADMIN DELETE
    // =========================================================

    public void adminDelete(Long id) {

        applicationRepository.delete(
                getEntity(id)
        );
    }


    // =========================================================
    // GET APPLICATION
    // =========================================================

    private JobApplication getEntity(Long id) {

        return applicationRepository
                .findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Application not found: " + id
                        )
                );
    }


    // =========================================================
    // GET JOB
    // =========================================================

    private Job getJob(Long id) {

        return jobRepository
                .findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Job not found: " + id
                        )
                );
    }


    // =========================================================
    // GET USER
    // =========================================================

    private User getUser(String email) {

        return userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found"
                        )
                );
    }


    // =========================================================
    // ENTITY -> RESPONSE
    // =========================================================

    private ApplicationResponse toResponse(
            JobApplication application
    ) {

        return new ApplicationResponse(
                application.getId(),
                application.getJob().getId(),
                application.getJob().getTitle(),
                application.getJob().getCompany(),
                application.getCandidate().getId(),
                application.getCandidate().getName(),
                application.getCandidate().getEmail(),
                application.getStatus(),
                application.getAppliedAt(),
                application.getCoverLetter()
        );
    }
}