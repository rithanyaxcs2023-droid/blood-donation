# Blood Donation System

A comprehensive web application for managing blood donations, donors, and blood requests.

## Features

- **Donor Management**: Register, update, and manage donor information
- **Blood Inventory**: Track blood types, quantities, and expiration dates
- **Request System**: Handle blood requests from hospitals and individuals
- **Matching Algorithm**: Automatically match donors with requests based on blood type compatibility
- **Admin Dashboard**: Manage users, view statistics, and oversee operations
- **Search Functionality**: Find donors and blood units by various criteria

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js with Express
- **Database**: SQLite for simplicity and portability
- **Authentication**: Basic session-based authentication

## Project Structure

```
blood-donation-system/
├── frontend/
│   ├── index.html          # Main application page
│   ├── dashboard.html      # Admin dashboard
│   ├── css/
│   │   ├── styles.css      # Main styles
│   │   └── dashboard.css   # Admin dashboard styles
│   ├── js/
│   │   ├── app.js          # Main application logic
│   │   ├── dashboard.js    # Admin dashboard logic
│   │   └── api.js          # API communication
│   └── assets/
│       └── images/         # Application images
├── backend/
│   ├── server.js           # Express server
│   ├── database.js         # Database setup and queries
│   ├── routes/
│   │   ├── donors.js       # Donor API routes
│   │   ├── blood.js        # Blood inventory API routes
│   │   ├── requests.js     # Request API routes
│   │   └── auth.js         # Authentication routes
│   └── middleware/
│       └── auth.js         # Authentication middleware
├── data/
│   └── database.db         # SQLite database
└── package.json            # Project dependencies
```

## Installation

1. Clone the repository
2. Navigate to the project directory: `cd blood-donation-system`
3. Install dependencies: `npm install`
4. Start the server: `npm start`
5. Open your browser and go to `http://localhost:3000`

## Usage

### For Donors
1. Register as a donor with your blood type and contact information
2. Update your availability status
3. Receive notifications for matching requests

### For Hospitals/Requesters
1. Register your facility
2. Create blood requests with required blood types and quantities
3. Track request status and fulfillment

### For Administrators
1. Login to the admin dashboard
2. Manage users, donors, and blood inventory
3. View system statistics and reports
4. Approve/reject requests and donations

## Blood Type Compatibility

The system follows standard blood type compatibility rules:
- O- can donate to all types
- O+ can donate to O+, A+, B+, AB+
- A- can donate to A-, A+, AB-, AB+
- A+ can donate to A+, AB+
- B- can donate to B-, B+, AB-, AB+
- B+ can donate to B+, AB+
- AB- can donate to AB-, AB+
- AB+ can donate to AB+ only

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.