import { useEffect, useState } from "react";

const URL =
  "https://dummyjson.com/products?limit=0&select=id,title,price,thumbnail,category,rating";

// The catalogue is requested once and shared by every page that needs it
let cache = null;
let loaded = null; // the finished list, readable without waiting

const loadProducts = () => {
  if (!cache) {
    cache = fetch(URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Products: HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        loaded = json.products || [];
        return loaded;
      })
      .catch((error) => {
        cache = null; // let the next page try again
        throw error;
      });
  }
  return cache;
};

const useProducts = () => {
  const [data, setData] = useState(loaded || []);
  const [loading, setLoading] = useState(!loaded);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (loaded) return;
    let active = true;

    loadProducts()
      .then((products) => {
        if (active) setData(products);
      })
      .catch((e) => {
        console.log(e);
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { data, loading, error };
};

export default useProducts;
