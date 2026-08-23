package com.hireflow.service;

import com.hireflow.dto.JobRequest;
import com.hireflow.dto.JobResponse;
import com.hireflow.entity.Job;
import com.hireflow.entity.Role;
import com.hireflow.entity.User;
import com.hireflow.exception.ResourceNotFoundException;
import com.hireflow.repository.JobRepository;
import com.hireflow.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
@Transactional
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;


    // =========================================================
    // CREATE JOB
    // =========================================================

    public JobResponse create(
            JobRequest request,
            String email
    ) {

        User recruiter = getUser(email);

        if (recruiter.getRole() != Role.RECRUITER &&
                recruiter.getRole() != Role.ADMIN) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Only recruiters can create jobs"
            );
        }

        Job job = new Job();

        job.setRecruiter(recruiter);

        copy(request, job);

        return toResponse(
                jobRepository.save(job)
        );
    }


    // =========================================================
    // GET JOB
    // =========================================================

    @Transactional(readOnly = true)
    public JobResponse get(Long id) {

        return toResponse(
                getEntity(id)
        );
    }


    // =========================================================
    // SEARCH JOBS
    // =========================================================

    @Transactional(readOnly = true)
    public Page<JobResponse> search(
            String q,
            int page,
            int size
    ) {

        Pageable pageable = createPageable(page, size);

        String keyword =
                q == null ? "" : q.trim();

        return jobRepository
                .findByTitleContainingIgnoreCaseOrSkillsContainingIgnoreCaseOrLocationContainingIgnoreCase(
                        keyword,
                        keyword,
                        keyword,
                        pageable
                )
                .map(this::toResponse);
    }


    // =========================================================
    // ALL JOBS
    // =========================================================

    @Transactional(readOnly = true)
    public Page<JobResponse> all(
            int page,
            int size
    ) {

        Pageable pageable = createPageable(page, size);

        return jobRepository
                .findAll(pageable)
                .map(this::toResponse);
    }


    // =========================================================
    // UPDATE JOB
    // =========================================================

    public JobResponse update(
            Long id,
            JobRequest request,
            String email,
            boolean admin
    ) {

        Job job = getEntity(id);

        if (!admin &&
                !job.getRecruiter()
                        .getEmail()
                        .equalsIgnoreCase(email)) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You can only update your own jobs"
            );
        }

        copy(request, job);

        return toResponse(
                jobRepository.save(job)
        );
    }


    // =========================================================
    // DELETE JOB
    // =========================================================

    public void delete(
            Long id,
            String email,
            boolean admin
    ) {

        Job job = getEntity(id);

        if (!admin &&
                !job.getRecruiter()
                        .getEmail()
                        .equalsIgnoreCase(email)) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You can only delete your own jobs"
            );
        }

        jobRepository.delete(job);
    }


    // =========================================================
    // RECRUITER JOBS
    // =========================================================

    @Transactional(readOnly = true)
    public Page<JobResponse> recruiterJobs(
            String email,
            int page,
            int size
    ) {

        User recruiter = getUser(email);

        Pageable pageable = createPageable(page, size);

        return jobRepository
                .findByRecruiterId(
                        recruiter.getId(),
                        pageable
                )
                .map(this::toResponse);
    }


    // =========================================================
    // GET ENTITY
    // =========================================================

    private Job getEntity(Long id) {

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
    // PAGINATION
    // =========================================================

    private Pageable createPageable(
            int page,
            int size
    ) {

        int safePage = Math.max(page, 0);

        int safeSize = Math.min(
                Math.max(size, 1),
                50
        );

        return PageRequest.of(
                safePage,
                safeSize,
                Sort.by(
                        Sort.Direction.DESC,
                        "createdAt"
                )
        );
    }


    // =========================================================
    // COPY REQUEST TO ENTITY
    // =========================================================

    private void copy(
            JobRequest request,
            Job job
    ) {

        job.setTitle(request.title());
        job.setDescription(request.description());
        job.setCompany(request.company());
        job.setLocation(request.location());
        job.setJobType(request.jobType());
        job.setMinExperience(request.minExperience());
        job.setMaxExperience(request.maxExperience());
        job.setSalaryMin(request.salaryMin());
        job.setSalaryMax(request.salaryMax());
        job.setSkills(request.skills());
    }


    // =========================================================
    // ENTITY TO RESPONSE
    // =========================================================

    private JobResponse toResponse(Job job) {

        return new JobResponse(
                job.getId(),
                job.getTitle(),
                job.getDescription(),
                job.getCompany(),
                job.getLocation(),
                job.getJobType(),
                job.getMinExperience(),
                job.getMaxExperience(),
                job.getSalaryMin(),
                job.getSalaryMax(),
                job.getSkills(),
                job.getCreatedAt(),
                job.getRecruiter().getId(),
                job.getRecruiter().getName()
        );
    }
}