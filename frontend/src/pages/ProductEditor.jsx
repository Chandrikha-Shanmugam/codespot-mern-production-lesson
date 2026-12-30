import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import ProductForm from "../components/ProductForm";
import api, { errorMessage } from "../services/api";

// one page for both "new product" and "edit product"
function ProductEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api.get("/categories"),
      id ? api.get(`/products/${id}`) : null
    ])
      .then(([c, p]) => setData(
        { categories: c.data.categories, product: p?.data.product }))
      .catch((e) => setError(errorMessage(e, "Could not load the form")));
  }, [id]);

  const save = async (values, image) => {
    if (image) {
      const form = new FormData();
      form.append("image", image);
      values.imageUrl = (await api.post("/uploads", form)).data.imageUrl;
    }
    const { data: saved } = id
      ? await api.put(`/products/${id}`, values)
      : await api.post("/products", values);
    navigate(`/products/${saved.product._id}`);
  };

  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p role="status">Loading...</p>;

  return (
    <section>
      <h1>{id ? "Edit product" : "Add product"}</h1>
      <ProductForm initial={data.product} categories={data.categories} onSave={save} />
    </section>
  );
}

export default ProductEditor;
