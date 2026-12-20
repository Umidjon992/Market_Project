import { Button } from "@mui/material";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "@/store/actions";
import { formatPrice } from "@/lib/cart";
import styles from "./Profile.module.css";

const formatDate = (iso) =>
  new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const Profile = () => {
  const user = useSelector((state) => state.auth);
  const allOrders = useSelector((state) => state.orders);
  const dispatch = useDispatch();

  if (!user) return <Navigate to="/login" replace />;

  const orders = allOrders.filter((o) => o.username === user.username);
  const fullName =
    [user.firstName, user.lastName].filter(Boolean).join(" ") || user.username;

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.card} ${styles.user}`}>
        <div className={styles.avatar}>{fullName[0].toUpperCase()}</div>
        <div className={styles.userInfo}>
          <h1>{fullName}</h1>
          <p>@{user.username}</p>
          {user.email && <p>{user.email}</p>}
        </div>
        <Button
          variant="outlined"
          color="error"
          onClick={() => dispatch(logoutUser())}
        >
          Logout
        </Button>
      </div>

      <h2 className={styles.sectionTitle}>My orders</h2>

      {orders.length === 0 ? (
        <div className={`${styles.card} ${styles.empty}`}>
          <p>You have no orders yet.</p>
          <Button
            component={Link}
            to="/product"
            variant="contained"
            sx={{ mt: 2 }}
          >
            Go shopping
          </Button>
        </div>
      ) : (
        orders.map((order) => (
          <div className={styles.card} key={order.number}>
            <div className={styles.orderHead}>
              <b>Order {order.number}</b>
              <span>{formatDate(order.date)}</span>
            </div>

            {order.items.map((item) => (
              <div className={styles.item} key={item.id}>
                <span>
                  {item.title} × {item.qty}
                </span>
                <span>{formatPrice(item.price * item.qty)}</span>
              </div>
            ))}

            <div className={styles.orderFoot}>
              <span>
                {order.city}, {order.address} · {order.payment}
              </span>
              <b>{formatPrice(order.total)}</b>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Profile;
