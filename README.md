# Lab 5 - Full CRUD with REST API (Flask Backend)

## Features:
✅ **Complete CRUD** operations via REST API  
✅ **Backend**: Flask REST API server  
✅ **Frontend**: JavaScript Fetch API  
✅ **HTTP Methods**: GET, POST, PUT, DELETE

## Project Structure:
```
├── app.py              # Flask REST API server
├── requirements.txt    # Python dependencies
├── index.html          # Main page (READ)
├── index.js            # Frontend logic
├── creat.html          # Create form (POST)
├── edit.html           # Edit form (PUT)
└── css/                # Styles
```

## REST API Endpoints:

### 📖 READ (GET)
```javascript
// Get all items
GET /api/items
Response: [{ id, car, capacity, year, number, ... }]

// Get one item by ID
GET /api/items/:id
Response: { id, car, capacity, year, number, ... }

// Search with query params
GET /api/items?search=truck
GET /api/items?sortBy=capacity&sortOrder=desc
```

### ✏️ CREATE (POST)
```javascript
POST /api/items
Body: { car, capacity, year, number, ... }
Response: 201 Created
```

### 🔄 UPDATE (PUT)
```javascript
PUT /api/items/:id
Body: { car, capacity, year, number, ... }
Response: 200 OK
```

### ❌ DELETE (DELETE)
```javascript
DELETE /api/items/:id
Response: 204 No Content
```

## Frontend Implementation:

**index.js - READ:**
```javascript
async function loadCars() {
    const response = await fetch(API_URL);
    cars = await response.json();
}
```

**creat.html - CREATE:**
```javascript
const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newCar)
});
```

**edit.html - UPDATE:**
```javascript
const response = await fetch(`${API_URL}/${editId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedCar)
});
```

**index.js - DELETE:**
```javascript
const response = await fetch(`${API_URL}/${selectedCarId}`, {
    method: 'DELETE'
});
```

## How to Run:

### 1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

### 2. Start Flask server:
```bash
python app.py
```
Server runs on: http://127.0.0.1:5000

### 3. Open frontend:
```bash
# Option 1: Python HTTP server
python -m http.server 8000

# Option 2: Just open in browser
open index.html
```

Frontend: http://localhost:8000

## Technologies:
- **Backend**: Python Flask, Flask-CORS
- **Frontend**: Vanilla JavaScript, Fetch API
- **API**: RESTful with proper HTTP methods
- **Data**: In-memory storage (dict)
