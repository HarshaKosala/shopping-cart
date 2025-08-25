import { useReducer } from 'react'
import './App.css'
import { InventoryCompoenent } from './components/Inventory'
import { ShoppingCart } from './components/Cart'
import { cartReducer, initialState } from './reducer/cartReducer'
import { initialInventory } from './data/inventory'

function App() {
  const [state,  dispatch] = useReducer(cartReducer, { ...initialState, inventory: initialInventory });

  return (
    <>
      <InventoryCompoenent
        inventory={state.inventory}
        addToCart={(item) => dispatch({type:'ADD_TO_CART', payload: item})}
      ></InventoryCompoenent>
      <ShoppingCart
        cart={state.cart}
        updateCart={(name, quantity) => dispatch({type: 'UPDATE_CART', payload: {name, quantity}})}
        removeFromCart={(name) => dispatch({type:'REMOVE_FROM_CART', payload: name})}
      ></ShoppingCart>
    </>
  )
}

export default App
