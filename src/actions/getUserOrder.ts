"use server";

import { PrismaClient } from "@prisma/client";

export async function getShippingInfo(userId: string) {
  const prisma = new PrismaClient();
  try {
    // 해당 userId의 주문 정보를 조회합니다.
    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        orderItems: true,
        user: {
          select: {
            address: true,
            phoneNumber: true,
          },
        },
      },
    });

    if (!orders || orders.length === 0) {
      return { message: "해당 사용자의 주문 내역이 없습니다." };
    }

    // 각 주문에 대해 배송 관련 정보를 구성합니다.
    const shippingInfo = orders.map(order => ({
      orderId: order.id,
      status: order.status,
      totalAmount: order.totalAmount,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      // 사용자 정보에서 배송 관련 데이터 (주소, 전화번호) 포함
      shippingAddress: order.user.address,
      phoneNumber: order.user.phoneNumber,
      items: order.orderItems.map(item => ({
        orderItemId: item.id,
        subMenuId: item.subMenuId,
        quantity: item.quantity,
        price: item.price,
      })),
    }));

    return shippingInfo;
  } catch (error) {
    console.error("배송 정보 조회 중 에러 발생:", error);
    throw error;
  }
}