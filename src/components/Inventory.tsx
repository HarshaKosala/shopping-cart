import React from 'react'
import type { Cart, Inventory } from '../types/types'

interface Props {
    inventory: Inventory[],
    addToCart: (item: Inventory) => void
}

export const InventoryCompoenent: React.FC<Props> = ({ inventory, addToCart}) => {
    return (
        <>
        {
                inventory.length ? 
                     <ul>
                        {
                inventory.length && inventory.map((item) => (
                    <li key={item.name}>
                        {item.name} - {item.quantity} - {item.unitPrice}
                        <button onClick={() => addToCart(item)}>Add to Cart</button>
                    </li>
                ))
            }
        </ul >
          : 'Empty Inventory'
        }
         
            
        </>
    )
}