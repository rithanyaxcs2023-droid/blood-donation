# 🩸 Blood Donation System - Save & Backup Guide

## 📁 **Your Saved Location**
```
C:\Users\Asus\Documents\Blood Donation System\
```

## 🎯 **How to Save Your Project**

### **Option 1: Save to Documents (Already Done) ✅**
Your project is now safely saved in:
```
C:\Users\Asus\Documents\Blood Donation System\
```

### **Option 2: Save to USB Drive**
1. Insert USB drive
2. Copy the entire folder:
   ```
   C:\Users\Asus\Documents\Blood Donation System\
   ```
3. Paste to your USB drive

### **Option 3: Save to Cloud Storage**
1. Upload the entire folder to:
   - Google Drive
   - Dropbox
   - OneDrive
   - iCloud Drive

### **Option 4: Create a ZIP Archive**
1. Right-click the folder
2. Select "Send to" → "Compressed (zipped) folder"
3. Name it: `Blood_Donation_System_Backup.zip`

## 🚀 **How to Run from Saved Location**

### **Method 1: Command Line (Recommended)**
```bash
cd "C:\Users\Asus\Documents\Blood Donation System"
npm start
```

### **Method 2: Using the Batch File**
1. Navigate to: `C:\Users\Asus\Documents\Blood Donation System\`
2. Double-click: `start_app.bat`
3. The server will start automatically

### **Method 3: Manual Node.js**
```bash
cd "C:\Users\Asus\Documents\Blood Donation System"
node backend/server.js
```

## 🌐 **Access Your Application**
- **URL:** http://localhost:3000
- **Login:** admin / admin123

## 💾 **Backup Your Database**

### **Database Location:**
```
C:\Users\Asus\Documents\Blood Donation System\data\database.db
```

### **To Backup Database:**
1. Copy the `database.db` file
2. Save it to a safe location
3. This contains all your donors, blood inventory, and requests

### **To Restore Database:**
1. Stop the server (Ctrl+C)
2. Replace the `database.db` file
3. Restart the server

## 📋 **Complete Project Structure**
```
Blood Donation System/
├── 📊 data/
│   └── database.db          # Your SQLite database
├── ⚙️ backend/
│   ├── server.js           # Express server
│   └── database.js         # Database operations
├── 🎨 frontend/
│   ├── index.html          # Main web application
│   ├── css/styles.css      # Professional styling
│   ├── js/app.js           # Application logic
│   └── js/api.js           # API communication
├── 📝 start_app.bat        # Easy startup script
├── 📖 view_database.js     # View database contents
├── 📊 populate_sample_data.js # Add sample data
├── 📋 package.json         # Dependencies
├── 📚 README.md & USAGE.md # Documentation
└── 💾 SAVE_GUIDE.md        # This guide
```

## 🔧 **Moving to a New Computer**

### **Complete Transfer:**
1. Copy the entire `Blood Donation System` folder
2. Paste to new computer
3. Open command prompt in the folder
4. Run: `npm install` (to reinstall dependencies)
5. Run: `npm start` (to start the server)

### **Dependencies Note:**
If moving to a new computer, you may need to:
```bash
npm install
```
This will reinstall all required packages.

## 🎊 **You're All Set!**

Your blood donation system is now:
- ✅ **Safely saved** in Documents
- ✅ **Fully functional** with sample data
- ✅ **Ready to use** anytime
- ✅ **Easy to backup** and restore
- ✅ **Portable** to other computers

**Start using it now:**
1. Navigate to: `C:\Users\Asus\Documents\Blood Donation System\`
2. Double-click: `start_app.bat`
3. Open browser: http://localhost:3000
4. Login: admin / admin123

Your project is now permanently saved and ready for use! 🎉