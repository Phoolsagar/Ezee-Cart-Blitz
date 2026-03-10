import { createSlice } from "@reduxjs/toolkit";
const initialState = {
	cartItems: [],
	cartNumbers: { subtotal: 0, shipping: 0, tax: 0, total: 0 },
};

export const cartSlice = createSlice({
	name: "cart",
	initialState,
	reducers: {
		addToCart: (state, action) => {
			//code to add item to the cart
			let { payload: item } = action;
			state.cartItems.push({ ...item, quantity: 1 });
		},
		removeFromCart: (state, action) => {
			//code to remove item from cart
			let { payload: item } = action;
			let index = state.cartItems.findIndex(
				(cartItem) => cartItem.id === item.id,
			);
			state.cartItems.splice(index, 1);
		},
		setQuantity: (state, action) => {
			let { item, qty } = action.payload;
			state.cartItems = state.cartItems.map((cartItem) => {
				return cartItem.id !== item.id
					? cartItem
					: { ...cartItem, quantity: cartItem.quantity + qty };
			});
			state.cartItems = state.cartItems.filter(
				(cartItem) => cartItem.quantity >= 1,
			);
		},
		setCartNumbers: (state) => {
			let subtotal = 0;
			let shipping = 0;
			for (let item of state.cartItems) {
				subtotal += item.quantity * item.price;
				shipping += item.quantity * 2;
			}
			let tax = (subtotal * 18) / 100;
			let total = subtotal + shipping + tax;
			state.cartNumbers = { subtotal, shipping, tax, total };
		},
		clearCart: (state) => {
			state.cartItems = [];
			state.cartNumbers = { subtotal: 0, shipping: 0, tax: 0, total: 0 };
		},
	},
});
export const {
	addToCart,
	removeFromCart,
	setQuantity,
	setCartNumbers,
	clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
