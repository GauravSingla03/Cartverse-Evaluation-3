import { configureStore, createSlice } from '@reduxjs/toolkit'
const read = (key, fallback) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback } }

const cartSlice = createSlice({
 name:'cart', initialState:read('cartverse_cart',[]),
 reducers:{
  addToCart(state, action) { const found=state.find(i=>i.id===action.payload); if(found) found.quantity+=1; else state.push({id:action.payload,quantity:1}) },
  setQuantity(state, action) { const item=state.find(i=>i.id===action.payload.id); if(item) item.quantity=Math.max(1,Number(action.payload.quantity)||1) },
  removeFromCart(state, action) { return state.filter(i=>i.id!==action.payload) },
  clearCart() { return [] }
 }
})
const wishlistSlice = createSlice({
 name:'wishlist', initialState:read('cartverse_wishlist',[]),
 reducers:{
  toggleWishlist(state, action) { const index=state.indexOf(action.payload); if(index>=0) state.splice(index,1); else state.push(action.payload) },
  clearWishlist() { return [] }
 }
})
export const { addToCart,setQuantity,removeFromCart,clearCart } = cartSlice.actions
export const { toggleWishlist,clearWishlist } = wishlistSlice.actions
export const store = configureStore({ reducer:{cart:cartSlice.reducer,wishlist:wishlistSlice.reducer} })
store.subscribe(()=> {
 try {
  localStorage.setItem('cartverse_cart',JSON.stringify(store.getState().cart))
  localStorage.setItem('cartverse_wishlist',JSON.stringify(store.getState().wishlist))
 } catch {}
})
