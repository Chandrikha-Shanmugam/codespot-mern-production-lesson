import { useState } from "react";

function ProductForm({ initial = {}, categories, onSave }) {
  const [name, setName] = useState(initial.name ?? "");
  const [price, setPrice] = useState(initial.price ?? "");
  const [category, setCategory] = useState(initial.category?._id ?? "");
  const [description, setDescription] = useState(initial.description ?? "");
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!name.trim()) return setError("Enter a product name");
    if (price === "" || Number(price) < 0) return setError("Enter a price of 0 or more");
    if (!category) return setError("Choose a category");

    setError("");
    setSaving(true);          // the button is disabled: no double submit
    try {
      await onSave(
        { name: name.trim(), price: Number(price), category, description,
          imageUrl: initial.imageUrl ?? "" },
        image
      );
    } catch (failure) {
      setError(failure.response?.data?.message || "Save failed");
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Name</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} />

      <label htmlFor="price">Price</label>
      <input id="price" type="number" value={price}
        onChange={(e) => setPrice(e.target.value)} />

      <label htmlFor="category">Category</label>
      <select id="category" value={category}
        onChange={(e) => setCategory(e.target.value)}>
        <option value="">Choose...</option>
        {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
      </select>

      <label htmlFor="description">Description</label>
      <textarea id="description" value={description}
        onChange={(e) => setDescription(e.target.value)} />

      <label htmlFor="image">Image (JPG, PNG or WEBP)</label>
      <input id="image" type="file" accept="image/png,image/jpeg,image/webp"
        onChange={(e) => setImage(e.target.files[0])} />

      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Save product"}
      </button>
    </form>
  );
}

export default ProductForm;
