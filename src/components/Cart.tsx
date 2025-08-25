import React from 'react'
import type { Cart } from '../types/types'

interface Props {
    cart: Cart[],
    updateCart: (name: string, quantiy: number) => void,
    removeFromCart: (name: string) => void
}

export const ShoppingCart: React.FC<Props> = ({ cart, updateCart, removeFromCart }) => {
    return (
        <>
            
                <ul>
                {
                    cart.map((cartItem: Cart) => (
                        <li>
                            {cartItem.name}, {cartItem.cartQuantity}
                            <button onClick={() => removeFromCart(cartItem.name)} >Remove</button>
                            <input onChange={(e) => updateCart(cartItem.name, Number(e.target.value))} />
                        </li>
                    ))
                }
                </ul>
                
            
        </>
    )
}