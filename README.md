# Lab 4 - Create & Edit Forms with Validation

## Features:
✅ **Create** new car form (creat.html)  
✅ **Edit** existing car form (edit.html)  
✅ **HTML validation** using attributes  
✅ **JavaScript validation** with alerts

## Main Files:
- `creat.html` - create new car form
- `edit.html` - edit car form
- `css/first.css` - form styles

## HTML Validation Attributes:
```html
<!-- Car Name -->
<input type="text" required minlength="2">

<!-- Capacity -->
<input type="number" required min="1000" max="50000">

<!-- Year -->
<input type="number" required min="1980" max="2025">

<!-- Vehicle Number -->
<input type="text" required pattern="[A-Z0-9]{5,10}">
```

## JavaScript Validation:
```javascript
// Check car name length
if (carName.length < 2) {
    alert("❌ Car name must be at least 2 characters!");
    return;
}

// Check capacity range
if (capacity < 1000 || capacity > 50000) {
    alert("❌ Capacity must be between 1000 and 50000 kg!");
    return;
}

// Success message
alert("✅ Car successfully added!");
```

## Validation Rules:
- **Car Name**: required, minimum 2 characters
- **Capacity**: required, 1000-50000 kg
- **Year**: required, 1980-2025
- **Vehicle Number**: required, 5-10 uppercase letters/numbers

## How to Run:
1. Start backend server: `python app.py`
2. Open `creat.html` to add new car
3. Open `edit.html` (select car first) to edit

## Technologies:
- HTML5 validation attributes
- JavaScript form validation
- Fetch API for POST/PUT requests
- localStorage for data transfer
