const API_URL = 'http://127.0.0.1:5000/api/items';

const carTableBody = document.querySelector("#carTable tbody");
const totalCapacitySpan = document.getElementById("totalCapacity");
const searchInput = document.getElementById("searchInput");

let selectedId = null;
let cars = [];

function renderTable(filter = "") {
    carTableBody.innerHTML = "";
    let totalCapacity = 0;

    cars.forEach((carObj) => {
        const itemId = carObj.id; 

        if (
            !carObj.car.toLowerCase().includes(filter.toLowerCase()) &&
            !carObj.number.toLowerCase().includes(filter.toLowerCase())
        ) return;

        totalCapacity += parseInt(carObj.capacity || 0);

        const tr = document.createElement("tr");
        tr.classList.add("car-row");

        const choiceTd = document.createElement("td");
        const circle = document.createElement("div");
        circle.classList.add("choice-circle");
        if (itemId === selectedId) circle.classList.add("selected");
        choiceTd.appendChild(circle);
        tr.appendChild(choiceTd);

        ["car", "capacity", "year", "number"].forEach(key => {
            const td = document.createElement("td");
            td.textContent = carObj[key];
            tr.appendChild(td);
        });

        tr.addEventListener("click", () => {
            document.querySelectorAll(".choice-circle").forEach(c => c.classList.remove("selected"));
            circle.classList.add("selected");
            selectedId = itemId;
        });

        tr.addEventListener("mouseover", () => circle.classList.add("hover"));
        tr.addEventListener("mouseout", () => circle.classList.remove("hover"));

        carTableBody.appendChild(tr);
    });

    totalCapacitySpan.textContent = totalCapacity;
}

async function loadCars() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }
        cars = await response.json();

        const currentIds = cars.map(car => car.id);
        if (selectedId && !currentIds.includes(selectedId)) {
            selectedId = null;
        }

        renderTable(searchInput.value);

    } catch (error) {
        console.error('Помилка завантаження даних з бекенду:', error);
        alert('Неможливо підключитися до бекенду. Переконайтеся, що Python-сервер запущений.');
    }
}

document.getElementById("deleteSelectedBtn").addEventListener("click", async () => {
    if (selectedId === null) {
        alert("Select a car to delete!");
        return;
    }
    if (!confirm("Are you sure you want to delete this car?")) return;

    try {
        const response = await fetch(`${API_URL}/${selectedId}`, {
            method: 'DELETE',
        });

        if (response.status !== 204) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        selectedId = null;
        await loadCars();

    } catch (error) {
        console.error('Помилка при видаленні елемента:', error);
        alert('Помилка при видаленні даних.');
    }
});


document.getElementById("editSelectedBtn").addEventListener("click", () => {
    if (selectedId === null) {
        alert("Select a car to edit!");
        return;
    }
    localStorage.setItem("editId", selectedId);
    window.location.href = "edit.html";
});

document.getElementById("addCarBtn").addEventListener("click", () => {
    window.location.href = "create.html";
});


loadCars();

searchInput.addEventListener("input", () => renderTable(searchInput.value));