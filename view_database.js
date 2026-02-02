const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to database
const dbPath = path.join(__dirname, 'data/database.db');
const db = new sqlite3.Database(dbPath);

console.log('=== BLOOD DONATION SYSTEM DATABASE ===\n');

// View Users
console.log('📋 USERS TABLE:');
db.all('SELECT * FROM users', (err, rows) => {
    if (err) {
        console.error('Error reading users:', err);
    } else {
        rows.forEach(row => {
            console.log(`- ID: ${row.id}, Username: ${row.username}, Role: ${row.role}`);
        });
    }
    
    // View Donors
    console.log('\n👥 DONORS TABLE:');
    db.all('SELECT * FROM donors', (err, rows) => {
        if (err) {
            console.error('Error reading donors:', err);
        } else {
            rows.forEach(row => {
                console.log(`- ID: ${row.id}, Name: ${row.name}, Blood Type: ${row.blood_type}, Available: ${row.is_available ? 'Yes' : 'No'}`);
            });
        }
        
        // View Blood Inventory
        console.log('\n🩸 BLOOD INVENTORY TABLE:');
        db.all('SELECT * FROM blood_inventory', (err, rows) => {
            if (err) {
                console.error('Error reading blood inventory:', err);
            } else {
                rows.forEach(row => {
                    console.log(`- ID: ${row.id}, Type: ${row.blood_type}, Quantity: ${row.quantity_ml}ml, Status: ${row.status}, Donor ID: ${row.donor_id || 'N/A'}`);
                });
            }
            
            // View Requests
            console.log('\n📋 REQUESTS TABLE:');
            db.all('SELECT * FROM requests', (err, rows) => {
                if (err) {
                    console.error('Error reading requests:', err);
                } else {
                    rows.forEach(row => {
                        console.log(`- ID: ${row.id}, Requester: ${row.requester_name}, Type: ${row.blood_type}, Quantity: ${row.quantity_ml}ml, Status: ${row.status}`);
                    });
                }
                
                console.log('\n=== DATABASE VIEW COMPLETE ===');
                db.close();
            });
        });
    });
});