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
public class ScheduleSession {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String time;
    private String title;
    private String speaker;
    private String type;
    private String track;
    
    public ScheduleSession(String time, String title, String speaker, String type, String track) {
        this.time = time;
        this.title = title;
        this.speaker = speaker;
        this.type = type;
        this.track = track;
    }
}
