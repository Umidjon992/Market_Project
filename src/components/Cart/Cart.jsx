import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteCart,
  addCart,
  clearCart,
  removeCart,
} from "../../redux/actions";
import "./cart.css";
import {
  Button,
  ButtonGroup,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { Link } from "react-router-dom";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const totalPrice = cart
    .reduce((sum, item) => sum + item.price * item.qty, 0)
    .toFixed(2);

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const showToast = (message, severity = "success") => {
    setToast({ open: true, message, severity });
  };

  const handleAdd = (item) => {
    dispatch(addCart(item));
    showToast(`Added: "${item.title}"`, "info");
  };

  const handleRemove = (item) => {
    dispatch(removeCart(item));
    showToast(`Removed: "${item.title}"`, "error");
  };

  const handleDelete = (item) => {
    dispatch(deleteCart(item));
    showToast(`Removed: "${item.title}"`, "error");
  };

  const handleClearAll = () => {
    dispatch(clearCart());
    showToast("Cart cleared!", "error");
  };

  return (
    <>
      {cart.length === 0 ? (
        <div className="cart-empty">
          {" "}
          <h1 className="empty-title">Your Cart is Empty</h1>{" "}
          <p className="empty-text">
            Looks like you haven’t added anything yet.
          </p>{" "}
          <Link to="/product">
            <Button variant="contained" sx={{ mt: 2 }}>
              Go Shopping{" "}
            </Button>{" "}
          </Link>{" "}
        </div>
      ) : (
        <div className="cart-wrapper">
          {" "}
          <div className="cart-left">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                {" "}
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="cart-img"
                />{" "}
                <div className="cart-info">
                  {" "}
                  <h3>{item.title}</h3>{" "}
                  <p className="cart-price">
                    ${item.price} <span className="qty">x{item.qty}</span>{" "}
                  </p>
                  <ButtonGroup sx={{ mt: 1 }}>
                    <Button
                      aria-label="Decrease quantity"
                      onClick={() => handleDelete(item)}
                    >
                      -
                    </Button>
                    <Button
                      aria-label="Increase quantity"
                      onClick={() => handleAdd(item)}
                    >
                      +
                    </Button>
                  </ButtonGroup>
                </div>
                <IconButton
                  className="cart-remove"
                  aria-label={`Remove ${item.title} from cart`}
                  onClick={() => handleRemove(item)}
                >
                  <DeleteOutlineIcon />
                </IconButton>
              </div>
            ))}{" "}
          </div>
          <div className="cart-right">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Total Items:</span> <strong>{totalItems}</strong>
            </div>
            <div className="summary-row">
              <span>Total Price:</span> <strong>${totalPrice}</strong>
            </div>

            <ButtonGroup sx={{ mt: 2 }}>
              <Button variant="contained" component={Link} to="/checkout">
                Checkout
              </Button>
              <Button color="error" onClick={handleClearAll}>
                Clear All
              </Button>
            </ButtonGroup>
          </div>
        </div>
      )}

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setToast({ ...toast, open: false })}
          severity={toast.severity}
          variant="filled"
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Cart;
