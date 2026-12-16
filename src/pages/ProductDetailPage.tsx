import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProductById, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";
import ProductList from "../components/ProductList";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    setRelated([]);
    getProductById(Number(id))
      .then((p) => {
        setProduct(p);
        setError("");
        if (p.categoryId) {
          getProducts({ categoryId: p.categoryId, limit: 4 })
            .then((res) =>
              setRelated(res.items.filter((item) => item.id !== p.id)),
            )
            .catch(() => setRelated([]));
        }
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="container status">Đang tải chi tiết sản phẩm...</p>;
  }

  if (error || !product) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy sản phẩm"}</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const handleAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <>
      <div className="container detail">
        <img
          src={product.image || "https://placehold.co/400x300?text=ShopMini"}
          alt={product.name}
        />
        <div className="detail-info">
          <Link to="/" className="back-link">
            ← Quay lại danh sách
          </Link>
          <span className="badge">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-desc">{product.description}</p>
          <p className="detail-stock">
            {product.stock > 0
              ? `Còn ${product.stock} sản phẩm`
              : "Tạm hết hàng"}
          </p>
          <button
            className="btn"
            disabled={product.stock === 0}
            onClick={handleAdd}
          >
            {added ? "✓ Đã thêm vào giỏ" : "Thêm vào giỏ hàng"}
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <ProductList title="Sản phẩm cùng danh mục" items={related} />
      )}
    </>
  );
}
