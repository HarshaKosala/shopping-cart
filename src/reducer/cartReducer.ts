import type { Actions, Inventory, State } from "../types/types";

export const initialState = {
    inventory: [],
    cart: []
}

export const cartReducer = (state: State, action: Actions): State => {
    switch (action.type) {
        case 'ADD_TO_CART': {
            const addedItem: Inventory = action.payload;
            const itemInInventory = state.inventory.find(item => item.name === addedItem.name);
            if (!itemInInventory) {
                return state;
            }
            if (itemInInventory.quantity <= 0) {
                return state;
            }
            const updatedInventory = state.inventory.map(item => item.name === addedItem.name ? { ...item, quantity: item.quantity - 1 } : item);
            const existingItemInCart = state.cart.find(item => item.name === addedItem.name);
            const updatedCart = existingItemInCart ? state.cart.map(item => item.name === addedItem.name ? {...item, cartQuantity: item.cartQuantity + 1, quantity: item.quantity -1} : item) :
                [ ...state.cart, { ...addedItem, cartQuantity: 1, quantity: addedItem.quantity - 1 } ];

            return { inventory: updatedInventory, cart: updatedCart }
        }
        case 'UPDATE_CART': {
            const cartItem = state.cart.find(item => item.name === action.payload.name);
            if (!cartItem) {
                return state;
            }
            const adjustQuantity = cartItem.cartQuantity - action.payload.quantity;
            const updatedInventory = state.inventory.map(item => item.name === cartItem.name ? {...item, quantity: item.quantity + adjustQuantity} : item);

            const updatedCart = state.cart.map(item => item.name === cartItem.name ? {...item, cartQuantity: adjustQuantity, quantity: item.quantity + adjustQuantity} : item);
            return { cart: updatedCart, inventory: updatedInventory };
        }
        case 'REMOVE_FROM_CART': {
            const itemName = action.payload;
            const cartItem = state.cart.find(item => item.name === itemName);
            if (!cartItem) {
                return state;
            }

            const updatedCart = state.cart.filter(item => item.name !== itemName);
            const updatedInventory = state.inventory.map(item => item.name === itemName ? { ...item, quantity: item.quantity + cartItem.cartQuantity } : item);

            return { cart: updatedCart, inventory: updatedInventory };
        }
        default:
            return state;
    }
}