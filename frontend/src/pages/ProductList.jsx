import { useState } from "react";
import ProductCard from "../components/ProductCard";
import useProducts from "../hooks/useProducts";

function ProductList() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { products, pages, loading, error } = useProducts(search, page);

  return (
    <section>
      <h1>Products</h1>
      <label htmlFor="search">Search by name</label>
      <input id="search" type="search" value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }} />

      {loading && <p role="status">Loading products...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products found.</p>}
      {products.map((p) => <ProductCard key={p._id} product={p} />)}

      <button type="button" disabled={page <= 1}
        onClick={() => setPage(page - 1)}>Previous</button>
      <span>Page {page} of {pages}</span>
      <button type="button" disabled={page >= pages}
        onClick={() => setPage(page + 1)}>Next</button>
    </section>
  );
}

export default ProductList;
