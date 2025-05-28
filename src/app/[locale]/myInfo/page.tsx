import { Input, NewPasswordInput, PasswordConfirmInput, PasswordInput } from "@/components/Input"
import { Tab } from "@/components/Tab"
import { OrderInfo, OrderItemInfo, OrderStatus, orderStatusArray } from "@/types/order"
import AddressForm from "@/widget/forms/AddressForm"
import { PrismaClient } from "@prisma/client"
import { getSession } from "next-auth/react"
import { getTranslations } from "next-intl/server"


// TODO: add i18n
export default async function InfoPage({
  searchParams
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const tab = (await searchParams)?.tab
  const session = await getSession();
  const t = await getTranslations("info");
  const isLoading = false;

  const orders: OrderInfo[] = [
    {
      id: "order-1-uuid",
      totalAmount: 300,
      status: OrderStatus.PENDING,
      orderItems: [
        {
          id: "order-item-1-uuid",
          subMenuId: "subMenu-1",
          quantity: 2,
          price: 100,
          title: "화장품 1",
          description: "화장품 설명",
          imageUrl: "https://oasisprodproduct.edge.naverncp.com/57622/detail/1_44676e00-e7e7-4b89-aaaa-7c8cfb2bee30.jpg"
        },
        {
          id: "order-item-2-uuid",
          subMenuId: "subMenu-2",
          quantity: 1,
          price: 100,
          title: "화장품 2",
          description: "화장품 설명",
          imageUrl: "https://oasisprodproduct.edge.naverncp.com/57622/detail/1_44676e00-e7e7-4b89-aaaa-7c8cfb2bee30.jpg"
        },
      ],
      createdAt: new Date("2025-03-20T10:00:00Z"),
      updatedAt: new Date("2025-03-20T10:00:00Z"),
      address: ""
    },
    {
      id: "order-2-uuid",
      totalAmount: 500,
      status: OrderStatus.CANCELLED,
      orderItems: [
        {
          id: "order-item-1-uuid",
          subMenuId: "subMenu-1",
          quantity: 2,
          price: 100,
          title: "화장품 1",
          description: "화장품 설명",
          imageUrl: "https://oasisprodproduct.edge.naverncp.com/57622/detail/1_44676e00-e7e7-4b89-aaaa-7c8cfb2bee30.jpg"
        },
      ],
      createdAt: new Date("2025-03-21T12:00:00Z"),
      updatedAt: new Date("2025-03-21T12:00:00Z"),
      deliveredAt: new Date("2025-03-21T12:00:00Z"),
      address: ""
    },
  ];

  return (
    <main className="container max-w-2xl mx-auto px-4 md:px-6 py-20 lg:py-48 min-h-svh text-font">
      <Tab />
      {/* 폼 전체 */}
      <form>
        {/* Personal Info 탭 */}
        {(tab === undefined || tab === "personal") && (
          <div className="mb-8 border border-font/30 bg-white">
            <div className="border-b border-font/30 p-4">
              <h2 className="text-lg font-semibold">Personal Information</h2>
              <p className="text-sm text-subfont">Update your personal details here.</p>
            </div>
            <div className="p-4 pb-8 space-y-4 border-b border-font/30">
              <Input label={t("personal.name")} name={'name'} type={'text'} defaultValue={session?.user.name || ""} bgColor="white" />
              <Input label={t("personal.email")} name={'email'} type={'text'} defaultValue={session?.user.email || ""} bgColor="white" />
              <Input label={t("personal.phone")} name={'phone'} type={'tel'} bgColor="white" />
            </div>
            <div className="p-4">
              <AddressForm bgColor="white"/>
            </div>
            <div className="border-t border-font/30 p-4">
              <button
                type="submit"
                disabled={isLoading}
                className="text-background bg-font border-font border border-solid transition-all duration-300 hover:bg-transparent hover:text-font mt-4 h-14 rounded-md font-bold px-4"
              >
                {isLoading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        )}

        {/* Shipping 탭 */}
        {tab === "shipping" && (!orders 
        ? <div>
            test
          </div>
        : <div className="mb-8 border border-font/30 bg-white shadow-sm">
            <div className="border-b border-font/30 p-4">
              <h2 className="text-lg font-semibold">배송현황</h2>
              <p className="text-sm text-subfont">현재 주문 및 배송 상태를 추적하세요.</p>
            </div>
            <div className="divide-y divide-font/30">
              {orders.map((order, i) => <div key={i}><OrderBlock order={order} /></div>)}
            </div>
          </div>
        )}

        {/* Security 탭 */}
        {tab === "security" && (
          <div className="mb-8 border border-font/30 bg-white shadow-sm">
            <div className="border-b border-font/30 p-4">
              <h2 className="text-lg font-semibold">Change Password</h2>
              <p className="text-sm text-subfont">Update your password to keep your account secure.</p>
            </div>
            <div className="p-4 space-y-4">
              <PasswordInput bgColor="white" />
              {/* Separator */}
              <div className="my-4 border-t border-font/30" />
              <NewPasswordInput bgColor="white" />
              <PasswordConfirmInput bgColor="white" />
            </div>
            <div className="border-t border-font/30 p-4">
              <button
                type="submit"
                disabled={isLoading}
                className="text-background bg-font border-font border border-solid transition-all duration-300 hover:bg-transparent hover:text-font mt-4 h-14 rounded-md font-bold px-4"
              >
                {isLoading ? "Updating..." : "Update Password"}
              </button>
            </div>
          </div>
        )}
      </form>
    </main>
  )
}

/**
 * 특정 userId의 주문(배송 관련) 정보를 반환하는 함수
 * @param userId - 주문을 조회할 사용자의 ID
 * @returns 주문 정보 배열 (OrderInfo[])
 */
export async function getShippingInfo(userId: string): Promise<OrderInfo[]> {
  const prisma = new PrismaClient();
  const orders = await prisma.order.findMany({
    where: { userId },
    include: {
      orderItems: true, // 각 주문의 주문 아이템 포함
    },
  });

  // 주문 정보를 OrderInfo 타입에 맞게 매핑하여 반환
  return orders.map(order => ({
    id: order.id,
    totalAmount: order.totalAmount,
    status: order.status as OrderStatus,
    orderItems: order.orderItems.map(item => ({
      id: item.id,
      subMenuId: item.subMenuId,
      quantity: item.quantity,
      price: item.price,
      title: item.title,
      description: item.description,
      imageUrl: item.imageUrl
    })),
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    deliveredAt: order.deliveredAt ?? undefined,
    address: order.address
  }));
}

export function getOrderStatusIndex(status: OrderStatus): number {
  return orderStatusArray.findIndex(
    (s) => s.toLowerCase() === status.toLowerCase()
  );
}

const OrderBlock = ({order} : {order: OrderInfo}) => {
  const step = getOrderStatusIndex(order.status);
  if (order.status === OrderStatus.COMPLETED) return (
    <div className="p-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold">Order #{order.id}</h3>
          <p className="text-sm text-subfont">Ordered on {order.createdAt.toDateString()}</p>
        </div>
        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">배송 완료</span>
      </div>
      <p className="text-sm mb-2">배송 완료: {order.deliveredAt?.toDateString() || "Delivered date not found"} </p>
      <div className="mt-3 mb-4">
        <h4 className="font-medium mb-2">주문 상품</h4>
        <div className="space-y-3">
          {order.orderItems.map((item, i) => {
            return <ItemCard key={i} item={item} />;
          })}
        </div>
      </div>
      <button type="button" className="px-3 py-1 border rounded text-sm border-font/30 hover:bg-gray-100">
        주문 상세 보기
      </button>
    </div>
  )
  else if(order.status === OrderStatus.CANCELLED) return (
    <div className="p-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold">Order #{order.id}</h3>
          <p className="text-sm text-gray-500">Ordered on {order.createdAt.toDateString()}</p>
        </div>
        <span className="px-2 py-1 text-xs bg-red-100 text-red-500 rounded-full">주문 취소</span>
      </div>
      <div className="mt-3 mb-4">
        <h4 className="font-medium mb-2">주문 상품</h4>
        <div className="space-y-3">
          {order.orderItems.map((item, i) => {
            return <ItemCard key={i} item={item} />;
          })}
        </div>
      </div>
      <button type="button" className="px-3 py-1 border rounded border-font/30 text-sm hover:bg-gray-100">
        주문 상세 보기
      </button>
    </div>
  )
  else return (
    <div className="p-4">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold">Order #{order.id}</h3>
          <p className="text-sm text-gray-500">Ordered on {order.createdAt.toDateString()}</p>
        </div>
        <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">배송중</span>
      </div>
      <div className="mt-3 mb-4">
        <h4 className="font-medium mb-2">주문 상품</h4>
        <div className="space-y-3">
          {order.orderItems.map((item, i) => {
            return <ItemCard key={i} item={item} />;
          })}
        </div>
      </div>
      <div className="px-4 pb-6 pt-2 sm:px-6 lg:px-8">
        <h4 className="sr-only">Status</h4>
        <div aria-hidden="true" className="mt-6">
          <div className="overflow-hidden rounded-full bg-gray-200">
            <div
              style={{ width: `calc((${step > 0 ? step - 1 : step} * 2 + 1) / 8 * 100%)` }}
              className="h-2 rounded-full bg-font"
            />
          </div>
          <div className="mt-6 hidden grid-cols-4 text-sm font-medium text-gray-600 sm:grid">
            <div className="text-font text-center">Order placed</div>
            <div className={`${step > 1 && "text-font"} text-center`}>
              Processing
            </div>
            <div className={`${step > 2 && "text-font"} text-center`}>
              Shipped
            </div>
            <div className={`${step > 3 && "text-font"} text-center`}>
              Delivered
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="px-3 py-1 border rounded text-sm border-font/30 hover:bg-gray-100">
        배송추적
      </button>
    </div>
  )
}

const ItemCard = ({item, key}: {item: OrderItemInfo, key: number}) => (
  <div className="flex items-center gap-3 p-2 border border-font rounded-md bg-secondary/90 shadow-sm" key={key}>
    <div className="w-16 h-16 bg-gray-100 rounded-md flex items-center justify-center overflow-hidden">
      <img src={item.imageUrl} alt="Product" className="object-cover" />
    </div>
    <div className="flex-1">
      <p className="font-medium">{item.title}</p>
      <p className="text-sm text-subfont">{item.description}</p>
      <div className="flex justify-between mt-1">
        <p className="text-sm">{item.price}원</p>
        <p className="text-sm">수량: {item.quantity}개</p>
      </div>
    </div>
  </div>
);