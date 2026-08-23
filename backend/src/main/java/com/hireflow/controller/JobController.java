package com.hireflow.controller;
import com.hireflow.dto.JobRequest;
import com.hireflow.dto.JobResponse;
import com.hireflow.service.JobService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

    private final JobService jobService;


    @GetMapping
    public Page<JobResponse> search(
            @RequestParam(defaultValue = "") String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return jobService.search(q, page, size);
    }


    @GetMapping("/{id}")
    public JobResponse get(@PathVariable Long id) {
        return jobService.get(id);
    }


    @PostMapping
    public JobResponse create(
            @Valid @RequestBody JobRequest request,
            Authentication authentication
    ) {
        return jobService.create(request, authentication.getName());
    }


    @PutMapping("/{id}")
    public JobResponse update(
            @PathVariable Long id,
            @Valid @RequestBody JobRequest request,
            Authentication authentication
    ) {
        boolean admin = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        return jobService.update(id, request, authentication.getName(), admin);
    }


    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id, Authentication authentication) {
        boolean admin = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        jobService.delete(id, authentication.getName(), admin);
    }


    @GetMapping("/recruiter/my-jobs")
    public Page<JobResponse> myJobs(
            Authentication authentication,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return jobService.recruiterJobs(authentication.getName(), page, size);
    }

}