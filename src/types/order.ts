export enum OrderStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  PREPARING = "PREPARING",
  SHIPPED = "SHIPPED",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export const orderStatusArray: OrderStatus[] = [
  OrderStatus.PENDING,
  OrderStatus.CONFIRMED,
  OrderStatus.PREPARING,
  OrderStatus.SHIPPED,
  OrderStatus.COMPLETED,
];

export type OrderItemInfo = {
  id: string;
  subMenuId: string;
  quantity: number;
  price: number;
  title: string;
  description: string;
  imageUrl: string;
};

export type OrderInfo = {
  id: string;
  totalAmount: number;
  status: OrderStatus;
  orderItems: OrderItemInfo[];
  createdAt: Date;
  updatedAt: Date;
  deliveredAt?: Date;
  address: string;
};
