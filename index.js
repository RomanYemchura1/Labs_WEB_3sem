const API_URL = 'http://127.0.0.1:5000/api/items';


const carTableBody = document.querySelector('#carTable tbody');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const addCarBtn = document.getElementById('addCarBtn');
const editSelectedBtn = document.getElementById('editSelectedBtn');
const deleteSelectedBtn = document.getElementById('deleteSelectedBtn');
const totalCapacityElement = document.getElementById('totalCapacity');

let cars = [];
let selectedCarId = null;
let currentSearch = '';
let currentSort = '';

async function loadCars() {
    try {
        
        let url = API_URL;
        const params = new URLSearchParams();
        
        if (currentSearch) {
            params.append('search', currentSearch);
        }
        
        if (currentSort) {
            const [sortBy, sortOrder] = currentSort.split('-');
            params.append('sortBy', sortBy);
            params.append('sortOrder', sortOrder);
        }
        
        if (params.toString()) {
            url += '?' + params.toString();
        }
        
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }
        cars = await response.json();
        renderCars(cars);
        updateTotalCapacity(cars);
    } catch (error) {
        console.error('Помилка завантаження автомобілів:', error);
        alert('Неможливо завантажити список автомобілів. Перевірте, чи запущено сервер.');
    }
}


function renderCars(carsToRender) {
    carTableBody.innerHTML = '';

    if (carsToRender.length === 0) {
        carTableBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">Автомобілі не знайдені</td></tr>';
        return;
    }

    carsToRender.forEach(car => {
        const row = document.createElement('tr');
        row.dataset.carId = car.id;
        row.innerHTML = `
            <td><input type="radio" name="selectedCar" value="${car.id}"></td>
            <td>${car.car}</td>
            <td>${car.capacity}</td>
            <td>${car.year}</td>
            <td>${car.number}</td>
        `;

        const radio = row.querySelector('input[type="radio"]');

        row.addEventListener('click', (e) => {
            if (e.target.tagName !== 'INPUT') {
                radio.checked = true;
            }
            selectedCarId = car.id;

            document.querySelectorAll('#carTable tbody tr').forEach(tr => {
                tr.classList.remove('selected');
            });

            row.classList.add('selected');
        });

        radio.addEventListener('change', () => {
            selectedCarId = car.id;
            document.querySelectorAll('#carTable tbody tr').forEach(tr => {
                tr.classList.remove('selected');
            });
            row.classList.add('selected');
        });

        carTableBody.appendChild(row);
    });
}


function updateTotalCapacity(carsToCalculate) {
    const total = carsToCalculate.reduce((sum, car) => sum + car.capacity, 0);
    totalCapacityElement.textContent = total.toLocaleString();
}


searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    loadCars();
});

sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    loadCars();
});


addCarBtn.addEventListener('click', () => {
    window.location.href = 'creat.html';
});


editSelectedBtn.addEventListener('click', () => {
    if (!selectedCarId) {
        alert('Будь ласка, виберіть автомобіль для редагування!');
        return;
    }

    localStorage.setItem('editId', selectedCarId);
    window.location.href = 'edit.html';
});

deleteSelectedBtn.addEventListener('click', async () => {
    if (!selectedCarId) {
        alert('Будь ласка, виберіть автомобіль для видалення!');
        return;
    }

    const carToDelete = cars.find(car => car.id === selectedCarId);
    if (!confirm(`Ви впевнені, що хочете видалити ${carToDelete.car}?`)) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${selectedCarId}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            alert('Автомобіль успішно видалено!');
            selectedCarId = null;
            loadCars();
        } else {
            const errorData = await response.json();
            throw new Error(`Помилка сервера: ${response.status} - ${errorData.message || 'Невідома помилка'}`);
        }
    } catch (error) {
        console.error('Помилка при видаленні автомобіля:', error);
        alert(`Помилка! Автомобіль не видалено. Деталі: ${error.message}`);
    }
});

loadCars();
