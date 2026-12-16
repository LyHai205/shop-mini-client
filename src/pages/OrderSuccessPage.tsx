import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Order } from "../types/api";
import { getOrderById } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getOrderById(Number(id))
      .then((res) => {
        setOrder(res);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="container status">Đang tải thông tin đơn hàng...</p>;
  }

  if (error || !order) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy đơn hàng"}</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  return (
    <div className="container order-success">
      <div className="success-banner">
        <h2>✓ Đặt hàng thành công!</h2>
        <p>
          Mã đơn hàng: <strong>#{order.id}</strong> · Trạng thái:{" "}
          <span className="badge">{order.status}</span>
        </p>
      </div>

      <div className="order-box">
        <h3>Thông tin người nhận</h3>
        <p>
          <strong>Họ tên:</strong> {order.customerName}
        </p>
        <p>
          <strong>Số điện thoại:</strong> {order.phone}
        </p>
        <p>
          <strong>Địa chỉ:</strong> {order.address}
        </p>
      </div>

      <div className="order-box">
        <h3>Chi tiết sản phẩm</h3>
        <table className="cart-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.productId}>
                <td>{item.name}</td>
                <td>{formatPrice(item.unitPrice)}</td>
                <td>{item.quantity}</td>
                <td>{formatPrice(item.unitPrice * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="order-total">
          Tổng thanh toán: <strong>{formatPrice(order.total)}</strong>
        </p>
      </div>

      <Link to="/" className="btn">
        ← Tiếp tục mua sắm
      </Link>
    </div>
  );
}
