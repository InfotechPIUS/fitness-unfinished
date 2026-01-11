# 🚀 How to Run FitTrack in VS Code - Step by Step

## Quick Start (5 Steps)

### Step 1: Open Project in VS Code
1. Open **VS Code**
2. Press `Ctrl+K` then `Ctrl+O` (or **File → Open Folder**)
3. Navigate to: `C:\Users\steph\OneDrive\Desktop\fitness-unfinished`
4. Click **"Select Folder"**

---

### Step 2: Set Up Database

**Option A: Using MySQL Command Line**
1. Open terminal in VS Code: Press `` Ctrl+` ``
2. Run MySQL:
   ```powershell
   mysql -u root -p
   ```
3. Create database:
   ```sql
   CREATE DATABASE fitness_db;
   USE fitness_db;
   ```
4. Open `backend/database.sql` in VS Code
5. Copy all SQL code and paste into MySQL terminal
6. Press Enter to execute

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Connect to your server
3. Open `backend/database.sql`
4. Execute the SQL file

---

### Step 3: Install Backend Dependencies

1. **Open Terminal** in VS Code: Press `` Ctrl+` ``
2. **Navigate to backend folder**:
   ```powershell
   cd backend
   ```
3. **Install dependencies**:
   ```powershell
   npm install
   ```
   Wait for installation to complete (you'll see `node_modules` folder appear)

---

### Step 4: Start Backend Server

**Method 1: Using Debugger (Easiest)**
1. Press `F5` (or click Run and Debug icon on left sidebar)
2. Select **"🚀 Start Backend Server"** from dropdown
3. Press `F5` again
4. ✅ Backend starts automatically!

**Method 2: Using Terminal**
1. Make sure you're in `backend` folder:
   ```powershell
   cd backend
   ```
2. Start server:
   ```powershell
   npm start
   ```
3. ✅ You should see: "Server running on port 3000"

**Keep this terminal/debugger running!**

---

### Step 5: Open Frontend

**Method 1: Using Live Server Extension (Recommended)**
1. **Install Live Server**:
   - Click Extensions icon (`Ctrl+Shift+X`)
   - Search "Live Server"
   - Install "Live Server" by Ritwick Dey

2. **Start Live Server**:
   - Right-click `index.html` in file explorer
   - Click **"Open with Live Server"**
   - ✅ Browser opens automatically!

**Method 2: Direct File Open**
1. Right-click `index.html`
2. Select **"Reveal in File Explorer"**
3. Double-click `index.html`
4. ✅ Opens in default browser

**Method 3: Using Terminal**
1. Open a **NEW terminal** (click `+` in terminal panel)
2. Run:
   ```powershell
   python -m http.server 8000
   ```
3. Open browser: `http://localhost:8000`

---

## ✅ You're Done!

You should now see:
- ✅ Backend running on port 3000
- ✅ Frontend open in browser
- ✅ Login screen appears

**Next Steps:**
1. Click **"Register here"** to create account
2. Fill in your information
3. Start tracking your fitness!

---

## VS Code Tips

### Keyboard Shortcuts
- `` Ctrl+` `` - Open/Close terminal
- `F5` - Start debugging (backend)
- `Ctrl+Shift+P` - Command palette
- `Ctrl+B` - Toggle sidebar
- `Ctrl+/` - Toggle comment

### Running Multiple Terminals
1. Click **split terminal icon** (right side of terminal panel)
2. Or right-click terminal tab → **"Split Terminal"**

**Recommended:**
- **Terminal 1**: Backend (`npm start` in backend folder)
- **Terminal 2**: Frontend server (optional)

### Using Tasks
1. Press `Ctrl+Shift+P`
2. Type **"Tasks: Run Task"**
3. Select:
   - **📦 Install Backend Dependencies**
   - **🚀 Start Backend Server**
   - **🌐 Start Frontend Server**

---

## Troubleshooting

### ❌ "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### ❌ "Port 3000 already in use"
**Solution:**
1. Find what's using port 3000:
   ```powershell
   netstat -ano | findstr :3000
   ```
2. Kill the process or change port in `backend/index.js`:
   ```javascript
   app.listen(3001, () => console.log("Server running on port 3001"));
   ```
3. Update `index.html` API URL (line ~2047):
   ```javascript
   const API_BASE_URL = 'http://localhost:3001/api';
   ```

### ❌ "MySQL connection failed"
**Solution:**
- Check MySQL is running
- Verify credentials in `backend/index.js`
- Make sure database `fitness_db` exists

### ❌ "Cannot connect to API"
**Solution:**
- Make sure backend is running (check terminal)
- Check API URL in `index.html`
- Open browser console (F12) to see errors

### ❌ Frontend not loading
**Solution:**
- Use Live Server extension (Method 1)
- Or use local server (Method 3)
- Check browser console (F12) for errors

---

## Complete Checklist

- [ ] Opened project in VS Code
- [ ] Created MySQL database (`fitness_db`)
- [ ] Ran database schema (`backend/database.sql`)
- [ ] Installed backend dependencies (`npm install` in backend folder)
- [ ] Started backend server (`npm start` or F5)
- [ ] Opened frontend (Live Server or browser)
- [ ] Registered an account
- [ ] Tested adding food/exercise/water

---

## Quick Command Reference

```powershell
# Terminal 1 - Backend (REQUIRED)
cd backend
npm install          # First time only
npm start            # Keep running

# Terminal 2 - Frontend (OPTIONAL)
python -m http.server 8000
# OR just use Live Server extension
```

---

**That's it! Your app is now running in VS Code! 🎉**

