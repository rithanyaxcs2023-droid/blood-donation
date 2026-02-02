const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

// Connect to database
const dbPath = path.join(__dirname, 'data/database.db');
const db = new sqlite3.Database(dbPath);

console.log('=== POPULATING SAMPLE DATA ===\n');

// Sample donors
const donors = [
    ['John Smith', 'O+', '555-0123', '123 Main St', '2024-01-15', 1],
    ['Sarah Johnson', 'A-', '555-0124', '456 Oak Ave', '2023-12-10', 1],
    ['Mike Davis', 'B+', '555-0125', '789 Pine Rd', '2024-02-20', 0],
    ['Emily Brown', 'AB-', '555-0126', '321 Elm St', '2023-11-05', 1],
    ['David Wilson', 'O-', '555-0127', '654 Maple Dr', '2024-01-30', 1]
];

// Sample blood inventory
const bloodUnits = [
    ['O+', 450, '2024-02-01', '2024-08-01', 1, 'available'],
    ['A-', 350, '2024-01-28', '2024-07-28', 2, 'available'],
    ['B+', 500, '2024-02-15', '2024-08-15', 3, 'available'],
    ['AB-', 250, '2024-01-20', '2024-07-20', 4, 'available'],
    ['O-', 400, '2024-02-10', '2024-08-10', 5, 'available']
];

// Sample requests
const requests = [
    ['City General Hospital', '555-1000', 'O+', 800, 'Emergency surgery', 'pending'],
    ['Regional Medical Center', '555-1001', 'A-', 600, 'Maternity ward', 'pending'],
    ['St. Mary Hospital', '555-1002', 'B+', 400, 'Trauma center', 'fulfilled'],
    ['County Clinic', '555-1003', 'AB-', 250, 'Rare blood type needed', 'pending']
];

// Insert donors
console.log('Adding sample donors...');
donors.forEach((donor, index) => {
    db.run(
        `INSERT INTO donors (name, blood_type, contact, address, last_donation_date, is_available) VALUES (?, ?, ?, ?, ?, ?)`,
        donor,
        (err) => {
            if (err) {
                console.error(`Error adding donor ${index + 1}:`, err);
            } else {
                console.log(`✓ Donor ${donor[0]} added successfully`);
            }
        }
    );
});

// Insert blood units
console.log('\nAdding sample blood units...');
bloodUnits.forEach((unit, index) => {
    db.run(
        `INSERT INTO blood_inventory (blood_type, quantity_ml, collection_date, expiration_date, donor_id, status) VALUES (?, ?, ?, ?, ?, ?)`,
        unit,
        (err) => {
            if (err) {
                console.error(`Error adding blood unit ${index + 1}:`, err);
            } else {
                console.log(`✓ Blood unit ${unit[0]} (${unit[1]}ml) added successfully`);
            }
        }
    );
});

// Insert requests
console.log('\nAdding sample requests...');
requests.forEach((request, index) => {
    db.run(
        `INSERT INTO requests (requester_name, requester_contact, blood_type, quantity_ml, reason, status) VALUES (?, ?, ?, ?, ?, ?)`,
        request,
        (err) => {
            if (err) {
                console.error(`Error adding request ${index + 1}:`, err);
            } else {
                console.log(`✓ Request from ${request[0]} added successfully`);
            }
        }
    );
});

setTimeout(() => {
    console.log('\n=== SAMPLE DATA POPULATION COMPLETE ===');
    console.log('✅ You can now use the web app with sample data!');
    console.log('🌐 Access: http://localhost:3000');
    console.log('🔑 Login: admin / admin123');
    db.close();
}, 2000);