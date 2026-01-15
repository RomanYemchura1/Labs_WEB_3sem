import {
    ADD_TO_CART,
    REMOVE_FROM_CART,
    INCREASE_QUANTITY,
    DECREASE_QUANTITY,
    CLEAR_CART,
    SET_CART
} from './actions';

const initialState = {
    items: [], 
    totalQuantity: 0,
    totalPrice: 0
};

const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CART: {
            const itemKey = action.payload.uniqueId || action.payload.id;
            const existingItem = state.items.find(item => 
                (item.uniqueId || item.id) === itemKey
            );
            
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        (item.uniqueId || item.id) === itemKey
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                    totalQuantity: state.totalQuantity + 1,
                    totalPrice: state.totalPrice + action.payload.price
                };
            } else {
                return {
                    ...state,
                    items: [...state.items, { ...action.payload, quantity: 1 }],
                    totalQuantity: state.totalQuantity + 1,
                    totalPrice: state.totalPrice + action.payload.price
                };
            }
        }

        case REMOVE_FROM_CART: {
            const itemToRemove = state.items.find(item => 
                (item.uniqueId || item.id) === action.payload
            );
            
            return {
                ...state,
                items: state.items.filter(item => 
                    (item.uniqueId || item.id) !== action.payload
                ),
                totalQuantity: state.totalQuantity - itemToRemove.quantity,
                totalPrice: state.totalPrice - (itemToRemove.price * itemToRemove.quantity)
            };
        }

        case INCREASE_QUANTITY: {
            const item = state.items.find(item => 
                (item.uniqueId || item.id) === action.payload
            );
            
            return {
                ...state,
                items: state.items.map(item =>
                    (item.uniqueId || item.id) === action.payload
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                ),
                totalQuantity: state.totalQuantity + 1,
                totalPrice: state.totalPrice + item.price
            };
        }

        case DECREASE_QUANTITY: {
            const item = state.items.find(item => 
                (item.uniqueId || item.id) === action.payload
            );
            
            if (item.quantity === 1) {
                return {
                    ...state,
                    items: state.items.filter(item => 
                        (item.uniqueId || item.id) !== action.payload
                    ),
                    totalQuantity: state.totalQuantity - 1,
                    totalPrice: state.totalPrice - item.price
                };
            } else {
                return {
                    ...state,
                    items: state.items.map(item =>
                        (item.uniqueId || item.id) === action.payload
                            ? { ...item, quantity: item.quantity - 1 }
                            : item
                    ),
                    totalQuantity: state.totalQuantity - 1,
                    totalPrice: state.totalPrice - item.price
                };
            }
        }

        case CLEAR_CART:
            return initialState;

        case SET_CART:
            return action.payload || initialState;

        default:
            return state;
    }
};

export default cartReducer;
