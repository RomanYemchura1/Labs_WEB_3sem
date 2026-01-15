const API_URL = 'http://127.0.0.1:5000/api/items';
const editId = localStorage.getItem("editId");
const form = document.getElementById("editCarForm");


if (!editId) {
    alert("No car selected for editing!");
    window.location.href = "index.html";
}


async function loadCarDetails() {
    try {
        const response = await fetch(`${API_URL}/${editId}`);
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        const car = await response.json();
        form.carName.value = car.car;
        form.capacity.value = car.capacity;
        form.year.value = car.year;
        form.number.value = car.number;

    } catch (error) {
        console.error('Помилка завантаження даних для редагування:', error);
        alert('Неможливо завантажити дані для редагування. Повернення до списку.');
        window.location.href = "index.html";
    }
}


form.addEventListener("submit", async e => {
    e.preventDefault();


    const updatedCar = {
        car: form.carName.value,
        capacity: +form.capacity.value,
        year: +form.year.value,
        number: form.number.value.toUpperCase()
    };


    try {

        const response = await fetch(`${API_URL}/${editId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedCar),
        });

        if (response.ok) {
            alert("Зміни успішно збережено!");

            localStorage.removeItem("editId");
            window.location.href = "index.html";
        } else {
            const errorData = await response.json();
            throw new Error(`Помилка сервера: ${response.status} - ${errorData.message || 'Невідома помилка'}`);
        }
    } catch (error) {
        console.error('Помилка при оновленні автомобіля:', error);
        alert(`Помилка! Зміни не збережено. Деталі: ${error.message}`);
    }
});


loadCarDetails();
