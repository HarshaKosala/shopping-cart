export interface Inventory {
    name: string,
    unitPrice: number,
    quantity: number
}

export interface Cart extends Inventory {
    cartQuantity: number
}

export interface State {
    inventory: Inventory[],
    cart: Cart[]
}

export type Actions = 
    | { type: 'ADD_TO_CART', payload: Inventory }
    | { type: 'UPDATE_CART', payload: { name: string, quantity: number } }
    | { type: 'REMOVE_FROM_CART', payload: string }


