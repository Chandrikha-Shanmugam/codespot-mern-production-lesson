import { useEffect, useState } from "react";
import api, { errorMessage } from "../services/api";

export default function useProducts(search, page) {
  const [state, setState] = useState(
    { products: [], pages: 1, loading: true, error: "" });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let current = true;      // ignore an answer that arrives too late
    setState((old) => ({ ...old, loading: true, error: "" }));

    api.get("/products", { params: { search, page, limit: 5 } })
      .then(({ data }) => current && setState({
        products: data.products,
        pages: data.pagination.totalPages || 1,
        loading: false,
        error: ""
      }))
      .catch((error) => current && setState((old) => ({
        ...old,
        loading: false,
        error: errorMessage(error, "Could not load products")
      })));

    return () => { current = false; };
  }, [search, page, version]);

  return { ...state, reload: () => setVersion((v) => v + 1) };
}
