import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useAuth } from "../context/AuthContext";
import api, { errorMessage } from "../services/api";
import { BACKEND_URL } from "../services/config";

function ProductDetail() {
  const { id } = useParams();                 // the :id part of the address
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(({ data }) => setProduct(data.product))
      .catch((e) => setError(errorMessage(e, "Could not load the product")));
  }, [id]);

  const remove = async () => {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    try {
      await api.delete(`/products/${id}`);
      navigate("/");
    } catch (e) {
      setError(errorMessage(e, "Delete failed"));
    }
  };

  if (error) return <p role="alert">{error}</p>;
  if (!product) return <p role="status">Loading...</p>;

  return (
    <section>
      <h1>{product.name}</h1>
      {product.imageUrl && (
        <img className="large" src={BACKEND_URL + product.imageUrl} alt={product.name} />
      )}
      <p>Rs {product.price} · {product.category?.name ?? "No category"}</p>
      <p>{product.description || "No description."}</p>
      <p>Added by {product.createdBy.name}</p>
      {user?.role === "admin" && (
        <>
          <Link className="button" to={`/products/${id}/edit`}>Edit</Link>
          <button type="button" className="danger" onClick={remove}>Delete</button>
        </>
      )}
    </section>
  );
}

export default ProductDetail;
