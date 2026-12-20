import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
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
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { logoutUser, setLanguage, setTheme } from "@/store/actions";
import { getCartCount } from "@/lib/cart";
import { useT } from "@/i18n";
import { navLinks } from "../navLinks";
import styles from "./Header.module.css";

// After this many pixels of scrolling the header becomes a floating pill
const SHRINK_AFTER_PX = 100;

const Header = () => {
  const t = useT();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth);
  const { lang, theme } = useSelector((state) => state.settings);
  const cartCount = useSelector((state) => getCartCount(state.cart));
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const range = [0, SHRINK_AFTER_PX];
  const width = useTransform(scrollY, range, ["100%", "90%"]);
  const borderRadius = useTransform(scrollY, range, ["0px", "50px"]);
  const top = useTransform(scrollY, range, [0, 10]);

  const closeMenu = () => setMenuOpen(false);

  // Esc closes the dropdown menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isDark = theme === "dark";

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
        aria-label={menuOpen ? t("header.closeMenu") : t("header.openMenu")}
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
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive ? `${styles.link} ${styles.linkActive}` : styles.link
                }
              >
                {t(item.key)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.tools}>
          <IconButton
            size="small"
            className={styles.tool}
            aria-label={isDark ? t("header.lightTheme") : t("header.darkTheme")}
            title={isDark ? t("header.lightTheme") : t("header.darkTheme")}
            onClick={() => dispatch(setTheme(isDark ? "light" : "dark"))}
          >
            {isDark ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
          </IconButton>

          <Button
            size="small"
            className={styles.language}
            aria-label={t("header.language")}
            title={t("header.language")}
            onClick={() => dispatch(setLanguage(lang === "ru" ? "en" : "ru"))}
          >
            {lang === "ru" ? "RU" : "EN"}
          </Button>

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
                {t("header.login")}
              </Button>
            )}

            {user ? (
              <Button
                onClick={() => dispatch(logoutUser())}
                startIcon={<LogoutIcon />}
              >
                {t("header.logout")}
              </Button>
            ) : (
              <Button
                component={Link}
                to="/register"
                startIcon={<PersonAddAlt1Icon />}
              >
                {t("header.register")}
              </Button>
            )}

            <Button
              component={Link}
              to="/cart"
              aria-label={t("header.cartCount", { count: cartCount })}
              startIcon={
                <Badge badgeContent={cartCount} color="error">
                  <ShoppingCartOutlinedIcon />
                </Badge>
              }
            >
              {t("header.cart")}
            </Button>
          </ButtonGroup>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
