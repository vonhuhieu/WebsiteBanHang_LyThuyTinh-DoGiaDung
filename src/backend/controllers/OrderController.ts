import { OrderStatus } from "@/backend/entities/Order";
import { OrderService, PlaceOrderInput } from "@/backend/services/OrderService";

const orderService = new OrderService();

export const OrderController = {
  placeOrder: (input: PlaceOrderInput) => orderService.placeOrder(input),
  trackOrders: (keyword: string) => orderService.trackOrders(keyword),
  getAdminDashboard: () => orderService.getAllOrdersForAdmin(),
  changeOrderStatus: (orderCode: string, status: OrderStatus) =>
    orderService.updateOrderStatus(orderCode, status),
};
