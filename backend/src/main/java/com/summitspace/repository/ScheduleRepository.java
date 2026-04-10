package com.summitspace.repository;

import com.summitspace.model.ScheduleSession;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ScheduleRepository extends JpaRepository<ScheduleSession, Long> {
}
