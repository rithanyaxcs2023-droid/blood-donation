# Blood Donation System - Usage Guide

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- Git (for cloning and version control)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd blood-donation-system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

## Default Login Credentials

- **Username:** `admin`
- **Password:** `admin123`

## System Features

### 1. Dashboard
The main overview page showing:
- Total number of donors
- Available blood inventory
- Pending and total requests
- Quick action buttons for common tasks

### 2. Donor Management
**Add New Donor:**
- Name, blood type, contact information
- Address and last donation date
- Availability status

**Search Donors:**
- Filter by blood type
- View all available donors
- Edit or delete donor information

### 3. Blood Inventory
**Add Blood Units:**
- Blood type and quantity
- Collection and expiration dates
- Optional donor ID linkage
- Status tracking (available, used, expired)

**Inventory Summary:**
- View total available blood by type
- Monitor inventory levels
- Track blood unit status

### 4. Request Management
**Create Requests:**
- Requester information
- Required blood type and quantity
- Reason for request
- Request status tracking

**Request Status:**
- Pending requests require fulfillment
- Can mark requests as fulfilled
- View request history

### 5. Blood Matching
**Automatic Matching:**
- Enter required blood type and quantity
- System finds compatible blood units
- Shows matching result with selected units
- Automatically updates inventory when matched

## Blood Type Compatibility

The system follows standard blood type compatibility rules:

| Donor Type | Can Donate To |
|------------|---------------|
| O-         | All types     |
| O+         | O+, A+, B+, AB+ |
| A-         | A-, A+, AB-, AB+ |
| A+         | A+, AB+       |
| B-         | B-, B+, AB-, AB+ |
| B+         | B+, AB+       |
| AB-        | AB-, AB+      |
| AB+        | AB+ only      |

## Admin Features

### Admin Dashboard
- View comprehensive system statistics
- Monitor donor and inventory status
- Track request fulfillment rates

### User Management
- Add new users (if extended)
- Manage user permissions
- View system activity

## API Endpoints

The system provides a RESTful API for integration:

### Authentication
- `POST /api/auth/login` - User login

### Donors
- `GET /api/donors` - Get all donors
- `GET /api/donors/search?bloodType=X` - Search donors by blood type
- `POST /api/donors` - Create new donor
- `PUT /api/donors/:id` - Update donor
- `DELETE /api/donors/:id` - Delete donor

### Blood Inventory
- `GET /api/blood` - Get all blood units
- `GET /api/blood/types` - Get inventory summary by type
- `GET /api/blood/:bloodType` - Get blood units by type
- `POST /api/blood` - Add blood unit
- `PUT /api/blood/:id/status` - Update blood unit status
- `DELETE /api/blood/:id` - Delete blood unit

### Requests
- `GET /api/requests` - Get all requests
- `POST /api/requests` - Create new request
- `PUT /api/requests/:id/status` - Update request status
- `DELETE /api/requests/:id` - Delete request

### Matching
- `POST /api/match` - Find compatible blood units

## Database Schema

The system uses SQLite with the following tables:

### users
- User authentication and roles

### donors
- Donor information and availability

### blood_inventory
- Blood unit tracking and status

### requests
- Blood request management

## Testing the System

### Using Test Data
To populate the database with sample data:

1. Open the SQLite database file: `data/database.db`
2. Execute the SQL commands from `test-data.sql`
3. Restart the server if needed

### Manual Testing
1. **Login as admin** using the default credentials
2. **Add sample donors** through the Donors tab
3. **Add blood inventory** through the Inventory tab
4. **Create requests** through the Requests tab
5. **Test matching** by searching for compatible blood
6. **Verify dashboard** updates with new data

## Troubleshooting

### Common Issues

**Server won't start:**
- Check if port 3000 is available
- Ensure Node.js is installed correctly
- Verify all dependencies are installed

**Database errors:**
- Check if the `data` directory exists
- Ensure SQLite3 is properly installed
- Verify file permissions

**Login fails:**
- Check username and password
- Ensure admin user was created during initialization
- Clear browser cache and try again

### Error Messages

- **"Database error"**: Check database connection and permissions
- **"Invalid credentials"**: Verify username and password
- **"Insufficient blood available"**: Add more blood units to inventory
- **"No match found"**: Try different blood type or reduce quantity

## Security Notes

- Default admin password should be changed in production
- Implement HTTPS for production deployment
- Add input validation and sanitization
- Consider implementing rate limiting for API endpoints

## Production Deployment

1. **Environment Variables:**
   - Set proper database connection strings
   - Configure production ports
   - Set secure authentication tokens

2. **Security:**
   - Use HTTPS
   - Implement proper authentication
   - Add input validation
   - Set up proper error handling

3. **Performance:**
   - Optimize database queries
   - Implement caching where appropriate
   - Monitor system performance

## Support

For issues, questions, or contributions:
- Check the project documentation
- Review the code comments
- Test with the provided test data
- Follow standard debugging practices

## License

This project is licensed under the MIT License - see the LICENSE file for details.