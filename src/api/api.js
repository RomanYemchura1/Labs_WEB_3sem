import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const fetchVehicles = async (filters = {}) => {
    try {
        const response = await api.get('/items', { params: filters });
        return response.data;
    } catch (error) {
        console.error('Error fetching vehicles:', error);
        throw error;
    }
};

export const fetchVehicleById = async (id) => {
    try {
        const response = await api.get(`/items/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching vehicle with ID ${id}:`, error);
        throw error;
    }
};

export const createVehicle = async (vehicleData) => {
    try {
        const response = await api.post('/items', vehicleData);
        return response.data;
    } catch (error) {
        console.error('Error creating vehicle:', error);
        throw error;
    }
};

export const updateVehicle = async (id, vehicleData) => {
    try {
        const response = await api.put(`/items/${id}`, vehicleData);
        return response.data;
    } catch (error) {
        console.error(`Error updating vehicle with ID ${id}:`, error);
        throw error;
    }
};

export const deleteVehicle = async (id) => {
    try {
        const response = await api.delete(`/items/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting vehicle with ID ${id}:`, error);
        throw error;
    }
};

export default api;
