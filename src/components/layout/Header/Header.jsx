import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, useScroll, useTransform } from "motion/react";
import { Badge, Button, ButtonGroup, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { logoutUser } from "@/store/actions";
import { getCartCount } from "@/lib/cart";
import { navLinks } from "../navLinks";
import styles from "./Header.module.css";

// After this many pixels of scrolling the header becomes a floating pill
const SHRINK_AFTER_PX = 100;

const Header = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth);
  const cartCount = useSelector((state) => getCartCount(state.cart));
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const range = [0, SHRINK_AFTER_PX];
  const width = useTransform(scrollY, range, ["100%", "90%"]);
  const borderRadius = useTransform(scrollY, range, ["0px", "50px"]);
  const top = useTransform(scrollY, range, [0, 10]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      style={{ width, top, borderRadius }}
      className={styles.header}
    >
      <Link to="/" className={styles.logo} onClick={closeMenu}>
        <span className={styles.logoAccent}>Fast</span>Express
      </Link>

      <IconButton
        className={styles.burger}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <CloseIcon /> : <MenuIcon />}
      </IconButton>

      {/* On desktop this wrapper is invisible; on phones it is the dropdown.
          Any click inside (a link or a button) closes it. */}
      <div
        className={menuOpen ? `${styles.menu} ${styles.menuOpen}` : styles.menu}
        onClick={closeMenu}
      >
        <ul className={styles.nav}>
          {navLinks.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className={styles.link}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <ButtonGroup variant="contained" className={styles.actions}>
          {user ? (
            <Button
              component={Link}
              to="/profile"
              startIcon={<PersonOutlineIcon />}
            >
              {user.firstName || user.username}
            </Button>
          ) : (
            <Button component={Link} to="/login" startIcon={<LoginIcon />}>
              Login
            </Button>
          )}

          {user ? (
            <Button
              onClick={() => dispatch(logoutUser())}
              startIcon={<LogoutIcon />}
            >
              Logout
            </Button>
          ) : (
            <Button
              component={Link}
              to="/register"
              startIcon={<PersonAddAlt1Icon />}
            >
              Register
            </Button>
          )}

          <Button
            component={Link}
            to="/cart"
            aria-label={`Cart, ${cartCount} items`}
            startIcon={
              <Badge badgeContent={cartCount} color="error">
                <ShoppingCartOutlinedIcon />
              </Badge>
            }
          >
            Cart
          </Button>
        </ButtonGroup>
      </div>
    </motion.header>
  );
};

export default Header;
