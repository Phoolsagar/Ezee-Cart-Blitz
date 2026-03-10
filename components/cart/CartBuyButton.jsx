import React from "react";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../../features/cart/cartSlice";

function CartBuyButton() {
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const buy = async () => {
		const result = await Swal.fire({
			title: "Do you want to place the order?",
			text: "Please confirm to continue",
			icon: "question",
			showCancelButton: true,
			confirmButtonText: "Yes",
			cancelButtonText: "No",
		});

		if (result.isConfirmed) {
			dispatch(clearCart());
			await Swal.fire({
				title: "ORDER PLACED",
				text: "Your order has been placed successfully.",
				icon: "success",
			});
			navigate("/");
		}
	};

	return (
		<button
			onClick={buy}
			className="btn btn-success d-block w-100 fw-bold mt-3"
		>
			Buy Now
		</button>
	);
}

export default CartBuyButton;
