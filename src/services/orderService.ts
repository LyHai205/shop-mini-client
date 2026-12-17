import { api } from "./api";
import type { Order, OrderInput } from "../types/api";

export type OrderSummary = {
  id: number;
  customerName?: string;
  phone?: string;
  total: number;
  status: string;
  createdAt: string;
};

export async function createOrder(input: OrderInput): Promise<Order> {
  const res = await api.post<Order>("/orders", input);
  return res.data;
}

export async function getOrderById(id: number): Promise<Order> {
  const res = await api.get<Order>(`/orders/${id}`);
  return res.data;
}

export async function getMyOrders(): Promise<OrderSummary[]> {
  const res = await api.get<OrderSummary[]>("/orders/my");
  return res.data;
}

export async function getAllOrders(): Promise<OrderSummary[]> {
  const res = await api.get<OrderSummary[]>("/orders");
  return res.data;
}

export async function updateOrderStatus(
  id: number,
  status: string,
): Promise<void> {
  await api.patch(`/orders/${id}/status`, { status });
}
