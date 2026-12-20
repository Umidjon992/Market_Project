import { useEffect, useState } from "react";
import { getProducts } from "@/api/products";

// The catalogue is requested once and shared by every page that needs it
let request = null; // the request in flight
let loaded = null; // the finished list, readable without waiting

const loadProducts = () => {
  if (!request) {
    request = getProducts()
      .then((products) => {
        loaded = products;
        return products;
      })
      .catch((error) => {
        request = null; // let the next page try again
        throw error;
      });
  }
  return request;
};

// Returns the whole catalogue: { data, loading, error }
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
