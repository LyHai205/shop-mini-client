import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";

export default function CategoryPage() {
  const { name } = useParams();
  const categoryName = decodeURIComponent(name || "");
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProducts()
      .then((all) => setItems(all.filter((p) => p.category === categoryName)))
      .finally(() => setLoading(false));
  }, [categoryName]);

  if (loading) return <p className="container status">Đang tải...</p>;

  return (
    <div className="container">
      <p>
        <Link to="/">← Về trang chủ</Link>
      </p>
      <ProductList title={`Danh mục: ${categoryName}`} items={items} />
    </div>
  );
}
