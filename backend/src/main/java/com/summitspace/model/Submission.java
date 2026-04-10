package com.summitspace.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class Submission {
    @Id
    private String id;
    private String title;
    private String abstractText;
    private String status;
    private String submittedAt;
    
    public Submission(String id, String title, String abstractText, String status, String submittedAt) {
        this.id = id;
        this.title = title;
        this.abstractText = abstractText;
        this.status = status;
        this.submittedAt = submittedAt;
    }
}
