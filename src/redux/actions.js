export const ADD_TO_CART = 'ADD_TO_CART';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
export const INCREASE_QUANTITY = 'INCREASE_QUANTITY';
export const DECREASE_QUANTITY = 'DECREASE_QUANTITY';
export const CLEAR_CART = 'CLEAR_CART';
export const SET_CART = 'SET_CART';

export const addToCart = (item) => ({
    type: ADD_TO_CART,
    payload: item
});

export const removeFromCart = (itemId) => ({
    type: REMOVE_FROM_CART,
    payload: itemId
});

export const increaseQuantity = (itemId) => ({
    type: INCREASE_QUANTITY,
    payload: itemId
});

export const decreaseQuantity = (itemId) => ({
    type: DECREASE_QUANTITY,
    payload: itemId
});

export const clearCart = () => ({
    type: CLEAR_CART
});

export const setCart = (cartState) => ({
    type: SET_CART,
    payload: cartState
});
