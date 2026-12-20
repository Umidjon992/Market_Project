import { useEffect, useState } from "react";
import { getProduct, getRelatedProducts } from "@/api/products";

// Loads one product and a few similar ones.
// `product` stays null when it does not exist or the request failed.
const useProduct = (id) => {
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      setProduct(null);
      setRelated([]);

      try {
        const data = await getProduct(id);
        if (!active) return;
        setProduct(data);

        // The page works without similar products, so their failure is quiet
        const similar = await getRelatedProducts(data).catch(() => []);
        if (active) setRelated(similar);
      } catch (error) {
        console.log(error);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();

    return () => {
      active = false;
    };
  }, [id]);

  return { product, related, loading };
};

export default useProduct;
