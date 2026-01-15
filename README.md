# Lab 3 - CRUD Operations with JavaScript Array Methods

## Features:
✅ **Search** by car name or number  
✅ **Sort** by different fields (name, capacity, year, number)  
✅ **Count Total** capacity using Array.reduce()  
✅ **CRUD Operations** (Create, Read, Update, Delete)

## Main Files:
- `index.html` - main page with car list and table
- `index.js` - main logic with Array methods
- `css/` - styles

## JavaScript Array Methods Used:
```javascript
// forEach() - render table rows
carsToRender.forEach(car => { ... });

// reduce() - calculate total capacity
const total = carsToCalculate.reduce((sum, car) => sum + car.capacity, 0);

// find() - search car by ID
const carToDelete = cars.find(car => car.id === selectedCarId);
```

## How to Run:
1. Start backend server: `python app.py`
2. Open `index.html` in browser
3. Server runs on http://localhost:8000

## Technologies:
- Vanilla JavaScript
- Fetch API
- Native DOM manipulation
- Array methods (forEach, reduce, find)
