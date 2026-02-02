-- Test data for Blood Donation System
-- This script can be used to populate the database with sample data for testing

-- Insert sample donors
INSERT INTO donors (name, blood_type, contact, address, last_donation_date, is_available) VALUES
('John Smith', 'O+', '555-0123', '123 Main St, City, State', '2024-01-15', 1),
('Sarah Johnson', 'A-', '555-0124', '456 Oak Ave, City, State', '2023-12-10', 1),
('Mike Davis', 'B+', '555-0125', '789 Pine Rd, City, State', '2024-02-20', 0),
('Emily Brown', 'AB-', '555-0126', '321 Elm St, City, State', '2023-11-05', 1),
('David Wilson', 'O-', '555-0127', '654 Maple Dr, City, State', '2024-01-30', 1),
('Lisa Anderson', 'A+', '555-0128', '987 Cedar Ln, City, State', '2023-10-15', 1),
('Tom Taylor', 'B-', '555-0129', '147 Birch Way, City, State', '2024-02-10', 0),
('Anna Martinez', 'AB+', '555-0130', '258 Spruce Ct, City, State', '2023-09-20', 1);

-- Insert sample blood inventory
INSERT INTO blood_inventory (blood_type, quantity_ml, collection_date, expiration_date, donor_id, status) VALUES
('O+', 450, '2024-02-01', '2024-08-01', 1, 'available'),
('A-', 350, '2024-01-28', '2024-07-28', 2, 'available'),
('B+', 500, '2024-02-15', '2024-08-15', 3, 'available'),
('AB-', 250, '2024-01-20', '2024-07-20', 4, 'available'),
('O-', 400, '2024-02-10', '2024-08-10', 5, 'available'),
('A+', 300, '2024-01-25', '2024-07-25', 6, 'available'),
('B-', 450, '2024-02-05', '2024-08-05', 7, 'available'),
('AB+', 200, '2024-01-30', '2024-07-30', 8, 'available'),
('O+', 350, '2024-02-12', '2024-08-12', 1, 'available'),
('A-', 400, '2024-01-15', '2024-07-15', 2, 'available');

-- Insert sample requests
INSERT INTO requests (requester_name, requester_contact, blood_type, quantity_ml, reason, status) VALUES
('City General Hospital', '555-1000', 'O+', 800, 'Emergency surgery', 'pending'),
('Regional Medical Center', '555-1001', 'A-', 600, 'Maternity ward', 'pending'),
('St. Mary Hospital', '555-1002', 'B+', 400, 'Trauma center', 'fulfilled'),
('County Clinic', '555-1003', 'AB-', 250, 'Rare blood type needed', 'pending'),
('Private Clinic', '555-1004', 'O-', 500, 'Universal donor needed', 'pending'),
('Children Hospital', '555-1005', 'A+', 300, 'Pediatric patients', 'pending');