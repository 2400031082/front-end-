USE conferencedb;

-- Insert Mock Submissions
INSERT IGNORE INTO submission (id, title, abstract_text, status, submitted_at) 
VALUES 
('SUB-101', 'Advancements in Agentic UI', 'Abstract goes here...', 'Accepted', '2026-03-12'),
('SUB-102', 'Sustainable CSS Architecture', 'Abstract goes here...', 'In Review', '2026-04-05'),
('SUB-103', 'The Future of WebAssembly', 'Abstract goes here...', 'Pending', '2026-04-08');

-- Insert Mock Schedule Sessions
INSERT IGNORE INTO schedule_session (time, title, speaker, type, track) 
VALUES 
('09:00 AM', 'Keynote: Technology for the Future', 'Dr. Evelyn Carter', 'Keynote', 'Main Stage'),
('11:00 AM', 'Deep Dive: State Machines in React', 'Marcus Chen', 'Technical', 'Track A'),
('02:00 PM', 'Panel: Ethics in Artificial Intelligence', 'Various', 'Panel', 'Main Stage'),
('04:00 PM', 'Workshop: Advanced Web Animations', 'Sarah Jones', 'Workshop', 'Track B');

-- Insert Mock Registrations
INSERT IGNORE INTO registration (name, type, status) 
VALUES 
('Alice Smith', 'Speaker', 'Confirmed'),
('Bob Johnson', 'Attendee', 'Confirmed'),
('Charlie Davis', 'Student', 'Pending Payment');

-- Insert Mock Users
INSERT IGNORE INTO app_user (email, password, role) 
VALUES 
('admin@test.com', '1234', 'ADMIN'),
('participant@test.com', '1234', 'PARTICIPANT');
