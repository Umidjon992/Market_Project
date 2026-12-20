import { IconButton } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../../redux/actions";

const FavoriteButton = ({ product, className }) => {
  const dispatch = useDispatch();
  const isFavorite = useSelector((state) =>
    state.favorites.some((x) => x.id === product.id)
  );

  return (
    <IconButton
      className={className}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={isFavorite}
      color={isFavorite ? "error" : "default"}
      onClick={() => dispatch(toggleFavorite(product))}
    >
      {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
    </IconButton>
  );
};

export default FavoriteButton;
