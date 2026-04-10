package com.summitspace.controller;

import com.summitspace.model.Registration;
import com.summitspace.model.ScheduleSession;
import com.summitspace.model.Submission;
import com.summitspace.model.AppUser;
import com.summitspace.repository.RegistrationRepository;
import com.summitspace.repository.ScheduleRepository;
import com.summitspace.repository.SubmissionRepository;
import com.summitspace.repository.AppUserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class ConferenceController {
    
    @Autowired
    private SubmissionRepository submissionRepository;
    
    @Autowired
    private ScheduleRepository scheduleRepository;
    
    @Autowired
    private RegistrationRepository registrationRepository;

    @Autowired
    private AppUserRepository appUserRepository;

    // User Authentication / Registration
    @PostMapping("/users/register")
    public ResponseEntity<?> registerUser(@RequestBody AppUser user) {
        if (appUserRepository.findByEmail(user.getEmail()) != null) {
            return ResponseEntity.badRequest().body("Email is already registered!");
        }
        
        if (user.getRole() == null || user.getRole().isEmpty()) {
            user.setRole("PARTICIPANT");
        }
        
        AppUser savedUser = appUserRepository.save(user);
        return ResponseEntity.ok(savedUser);
    }
    
    @PostMapping("/users/login")
    public ResponseEntity<?> loginUser(@RequestBody AppUser loginRequest) {
        AppUser existingUser = appUserRepository.findByEmail(loginRequest.getEmail());
        if (existingUser != null && existingUser.getPassword().equals(loginRequest.getPassword())) {
            return ResponseEntity.ok(existingUser);
        }
        return ResponseEntity.status(401).body("Invalid email or password!");
    }
    
    // Submissions
    @GetMapping("/submissions")
    public List<Submission> getAllSubmissions() {
        return submissionRepository.findAll();
    }
    
    @PostMapping("/submissions")
    public Submission createSubmission(@RequestBody Submission submission) {
        if (submission.getId() == null || submission.getId().isEmpty()) {
            submission.setId("SUB-" + (100 + submissionRepository.count()));
        }
        if (submission.getStatus() == null) {
            submission.setStatus("Pending");
        }
        return submissionRepository.save(submission);
    }
    
    @PutMapping("/submissions/{id}/status")
    public Submission updateSubmissionStatus(@PathVariable String id, @RequestBody String status) {
        return submissionRepository.findById(id).map(sub -> {
            sub.setStatus(status.replace("\"", ""));
            return submissionRepository.save(sub);
        }).orElseThrow(() -> new RuntimeException("Submission not found"));
    }
    
    // Schedule
    @GetMapping("/schedule")
    public List<ScheduleSession> getSchedule() {
        return scheduleRepository.findAll();
    }
    
    // Registrations
    @GetMapping("/registrations")
    public List<Registration> getRegistrations() {
        return registrationRepository.findAll();
    }
}
