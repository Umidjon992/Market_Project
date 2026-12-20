import {
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem,
  TextField,
} from "@mui/material";
import { useT } from "@/i18n";
import { RATINGS } from "./catalogFilters";
import styles from "./Catalog.module.css";

// Price, rating, brand and "in stock". `values` holds the current choice,
// `onChange(name, value)` reports a new one, `onReset` clears them all.
const FilterBar = ({ values, brands, active, onChange, onReset }) => {
  const t = useT();

  const priceField = (name, label) => (
    <TextField
      size="small"
      type="number"
      label={label}
      className={styles.price}
      value={values[name]}
      onChange={(e) => onChange(name, e.target.value)}
      slotProps={{ htmlInput: { min: 0, inputMode: "numeric" } }}
    />
  );

  return (
    <div className={styles.moreFilters}>
      {priceField("min", t("catalog.priceFrom"))}
      {priceField("max", t("catalog.priceTo"))}

      <TextField
        select
        size="small"
        label={t("catalog.rating")}
        className={styles.select}
        value={values.rating}
        onChange={(e) => onChange("rating", e.target.value)}
      >
        {RATINGS.map((rating) => (
          <MenuItem key={rating} value={String(rating)}>
            {rating === 0
              ? t("catalog.anyRating")
              : t("catalog.ratingFrom", { rating })}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        select
        size="small"
        label={t("catalog.brand")}
        className={styles.select}
        value={brands.includes(values.brand) ? values.brand : ""}
        onChange={(e) => onChange("brand", e.target.value)}
        slotProps={{
          select: { displayEmpty: true },
          inputLabel: { shrink: true },
        }}
      >
        <MenuItem value="">{t("catalog.anyBrand")}</MenuItem>
        {brands.map((brand) => (
          <MenuItem key={brand} value={brand}>
            {brand}
          </MenuItem>
        ))}
      </TextField>

      <FormControlLabel
        label={t("catalog.inStock")}
        control={
          <Checkbox
            size="small"
            checked={values.stock}
            onChange={(e) => onChange("stock", e.target.checked ? "1" : "")}
          />
        }
      />

      {active && (
        <Button size="small" onClick={onReset}>
          {t("catalog.reset")}
        </Button>
      )}
    </div>
  );
};

export default FilterBar;
