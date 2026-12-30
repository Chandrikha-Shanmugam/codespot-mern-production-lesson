import { Link } from "react-router";
import { BACKEND_URL } from "../services/config";

function ProductCard({ product }) {
  return (
    <article>
      {product.imageUrl && (
        <img src={BACKEND_URL + product.imageUrl} alt={product.name} />
      )}
      <h3><Link to={`/products/${product._id}`}>{product.name}</Link></h3>
      <span className="tag">{product.category?.name}</span>
      <strong>Rs {product.price}</strong>
    </article>
  );
}

export default ProductCard;
