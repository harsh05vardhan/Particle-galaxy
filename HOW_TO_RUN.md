# How to Run - Step by Step Instructions

## Method 1: Open Directly in Browser (Easiest)

### Step 1: Navigate to the project folder
1. Open File Explorer (Windows + E)
2. Navigate to: `D:\Holiday project\Three js`

### Step 2: Open the HTML file
1. Find the file named `index.html`
2. Double-click on `index.html`
3. It should open in your default web browser (Chrome, Edge, Firefox, etc.)

### Step 3: Enjoy!
- Move your mouse around the screen to interact with the particles
- The galaxy will automatically animate and rotate

**That's it! No installation needed.**

---

## Method 2: Using Local Server (Recommended - Better Performance)

### Option A: Using Python (If you have Python installed)

1. **Open PowerShell:**
   - Press `Windows Key + X`
   - Click on "Windows PowerShell" or "Terminal"

2. **Navigate to project folder:**
   ```
   cd "D:\Holiday project\Three js"
   ```

3. **Start the server:**
   ```
   python -m http.server 8000
   ```

4. **Open your browser:**
   - Open Chrome, Edge, or Firefox
   - Type in the address bar: `http://localhost:8000`
   - Press Enter

5. **To stop the server:**
   - Press `Ctrl + C` in the PowerShell window

---

### Option B: Using Node.js http-server (If you have Node.js installed)

1. **Open PowerShell:**
   - Press `Windows Key + X`
   - Click on "Windows PowerShell" or "Terminal"

2. **Navigate to project folder:**
   ```
   cd "D:\Holiday project\Three js"
   ```

3. **Start the server:**
   ```
   npx http-server -p 8000
   ```
   (First time, it may ask to install - type `y` and press Enter)

4. **Open your browser:**
   - Open Chrome, Edge, or Firefox
   - Type in the address bar: `http://localhost:8000`
   - Press Enter

5. **To stop the server:**
   - Press `Ctrl + C` in the PowerShell window

---

## Troubleshooting

**Problem: File doesn't load properly (blank screen)**
- **Solution:** Use Method 2 (Local Server) instead of opening directly

**Problem: Python command not found**
- **Solution:** You don't have Python installed - use Method 1 (Direct Browser) instead

**Problem: Port 8000 is already in use**
- **Solution:** Use a different port:
  - For Python: `python -m http.server 8080`
  - Then visit: `http://localhost:8080`

**Problem: Browser shows CORS error**
- **Solution:** Use Method 2 (Local Server) - this is the recommended approach

---

## Quick Start (Copy-Paste Commands)

**For Python:**
```powershell
cd "D:\Holiday project\Three js"
python -m http.server 8000
```

**For Node.js:**
```powershell
cd "D:\Holiday project\Three js"
npx http-server -p 8000
```

Then open: `http://localhost:8000` in your browser
