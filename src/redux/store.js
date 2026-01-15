import { createStore } from 'redux';
import cartReducer from './reducers';

const getUserCartKey = () => {
    const userEmail = localStorage.getItem('userEmail');
    return userEmail ? `vehicleCart_${userEmail}` : 'vehicleCart';
};

const loadFromLocalStorage = () => {
    try {
        const cartKey = getUserCartKey();
        const serializedState = localStorage.getItem(cartKey);
        if (serializedState === null) return undefined;
        return JSON.parse(serializedState);
    } catch (e) {
        console.warn("Error:", e);
        return undefined;
    }
};

const saveToLocalStorage = (state) => {
    try {
        const cartKey = getUserCartKey();
        const serializedState = JSON.stringify(state);
        localStorage.setItem(cartKey, serializedState);
    } catch (e) {
        console.warn("Error:", e);
    }
};

const persistedState = loadFromLocalStorage();

const store = createStore(
    cartReducer,
    persistedState,
    typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION__
        ? window.__REDUX_DEVTOOLS_EXTENSION__()
        : undefined
);

store.subscribe(() => {
    saveToLocalStorage(store.getState());
});

export default store;
