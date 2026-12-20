import { Button, ButtonGroup, IconButton } from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import styles from "./Cart.module.css";

// One line of the cart: picture, name, price, quantity buttons and a bin
const CartItem = ({ item, onIncrease, onDecrease, onRemove }) => (
  <div className={styles.item}>
    <img src={item.thumbnail} alt={item.title} className={styles.image} />

    <div className={styles.info}>
      <h3>{item.title}</h3>
      <p className={styles.price}>
        ${item.price} <span className={styles.qty}>x{item.qty}</span>
      </p>

      <ButtonGroup sx={{ mt: 1 }}>
        <Button aria-label="Decrease quantity" onClick={() => onDecrease(item)}>
          -
        </Button>
        <Button aria-label="Increase quantity" onClick={() => onIncrease(item)}>
          +
        </Button>
      </ButtonGroup>
    </div>

    <IconButton
      className={styles.remove}
      aria-label={`Remove ${item.title} from cart`}
      onClick={() => onRemove(item)}
    >
      <DeleteOutlineIcon />
    </IconButton>
  </div>
);

export default CartItem;
