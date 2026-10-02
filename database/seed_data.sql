-- NovaCare AI - Seed Database Schema & Mock Data
-- Powered by Zoho Catalyst DataStore Engine

CREATE TABLE IF NOT EXISTS Users (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  role VARCHAR(30) NOT NULL,
  phone VARCHAR(20),
  bloodGroup VARCHAR(5),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO Users (id, name, email, role, phone, bloodGroup) VALUES
('usr-p01', 'Eleanor Vance', 'eleanor@example.com', 'patient', '+1 555-0192', 'O+'),
('usr-d01', 'Dr. Aris Thorne', 'dr.thorne@novacare.com', 'doctor', '+1 555-0283', 'B+'),
('usr-h01', 'St. Jude Memorial Hospital', 'admin@stjude.org', 'hospital', '+1 555-9110', NULL),
('usr-ph01', 'MediQuick Pharmacy Hub', 'orders@mediquick.com', 'pharmacy', '+1 555-3482', NULL),
('usr-lab01', 'BioTech Diagnostics Lab', 'reports@biotechlabs.com', 'laboratory', '+1 555-7721', NULL),
('usr-amb01', 'Driver Marcus Vance', 'marcus.amb@novacare.com', 'ambulance', '+1 555-0192', NULL),
('usr-del01', 'Rider David Chen', 'david.delivery@novacare.com', 'delivery', '+1 555-4921', NULL),
('usr-adm01', 'Catalyst Admin Portal', 'admin@novacare.ai', 'admin', '+1 555-0000', NULL);
