import { Input, NewPasswordInput, PasswordConfirmInput, PasswordInput } from "@/components/Input"
import { Tab } from "@/components/Tab"
import AddressForm from "@/widget/forms/AddressForm"
import { getSession } from "next-auth/react"
import { getTranslations } from "next-intl/server"

export default async function InfoPage({
  searchParams
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const tab = (await searchParams)?.tab
  const session = await getSession();
  const t = await getTranslations("info");
  const isLoading = false;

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
        {tab === "shipping" && (
          <div className="space-y-8">
            <div className="bg-white shadow rounded p-6">
              <h2 className="text-xl font-semibold mb-2">배송현황</h2>
              <p className="text-gray-600 mb-4">Track your current orders and shipping status.</p>
              <div className="space-y-6">
                {/* 주문 1 */}
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-medium">Order #KR12345678</h3>
                      <p className="text-sm text-gray-500">Ordered on March 15, 2025</p>
                    </div>
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">배송 중</span>
                  </div>

                  <div className="mt-4 mb-6">
                    <h4 className="font-medium mb-3">주문 상품</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-2 border rounded-md">
                        <div className="w-16 h-16 bg-gray-100 rounded-md flex items-center justify-center overflow-hidden">
                          <img src="/placeholder.svg?height=64&width=64" alt="Product" className="object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">프리미엄 티셔츠</p>
                          <p className="text-sm text-gray-500">사이즈: L / 색상: 블랙</p>
                          <div className="flex justify-between mt-1">
                            <p className="text-sm">₩29,000</p>
                            <p className="text-sm">수량: 2개</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-2 border rounded-md">
                        <div className="w-16 h-16 bg-gray-100 rounded-md flex items-center justify-center overflow-hidden">
                          <img src="/placeholder.svg?height=64&width=64" alt="Product" className="object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">캐주얼 청바지</p>
                          <p className="text-sm text-gray-500">사이즈: 32 / 스타일: 슬림핏</p>
                          <div className="flex justify-between mt-1">
                            <p className="text-sm">₩45,000</p>
                            <p className="text-sm">수량: 1개</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 배송 진행 타임라인 */}
                  <div className="space-y-4">
                    <div className="relative">
                      <div className="flex items-center mb-2">
                        <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white">1</div>
                        <div className="ml-3">
                          <p className="font-medium">주문 확인</p>
                          <p className="text-sm text-gray-500">March 15, 10:30 AM</p>
                        </div>
                      </div>
                      <div className="absolute left-3 top-6 w-0.5 h-12 bg-blue-600"></div>
                    </div>

                    <div className="relative">
                      <div className="flex items-center mb-2">
                        <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white">2</div>
                        <div className="ml-3">
                          <p className="font-medium">상품 준비 중</p>
                          <p className="text-sm text-gray-500">March 16, 9:45 AM</p>
                        </div>
                      </div>
                      <div className="absolute left-3 top-6 w-0.5 h-12 bg-blue-600"></div>
                    </div>

                    <div className="relative">
                      <div className="flex items-center mb-2">
                        <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-white">3</div>
                        <div className="ml-3">
                          <p className="font-medium">배송 시작</p>
                          <p className="text-sm text-gray-500">March 17, 2:20 PM</p>
                        </div>
                      </div>
                      <div className="absolute left-3 top-6 w-0.5 h-12 bg-gray-300"></div>
                    </div>

                    <div className="relative">
                      <div className="flex items-center">
                        <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-gray-500">4</div>
                        <div className="ml-3">
                          <p className="font-medium text-gray-500">배송 완료</p>
                          <p className="text-sm text-gray-500">예상 도착: March 19</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t">
                    <h4 className="font-medium mb-2">배송 정보</h4>
                    <p className="text-sm">CJ 대한통운</p>
                    <p className="text-sm">운송장 번호: 1234567890</p>
                    <button
                      type="button"
                      className="mt-2 px-3 py-1 border rounded text-sm hover:bg-gray-100"
                    >
                      배송 추적
                    </button>
                  </div>
                </div>

                {/* 주문 2 */}
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-medium">Order #KR87654321</h3>
                      <p className="text-sm text-gray-500">Ordered on March 10, 2025</p>
                    </div>
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">배송 완료</span>
                  </div>
                  <p className="text-sm mb-2">배송 완료: March 14, 2025</p>
                  <div className="mt-3 mb-4">
                    <h4 className="font-medium mb-2">주문 상품</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-2 border rounded-md">
                        <div className="w-16 h-16 bg-gray-100 rounded-md flex items-center justify-center overflow-hidden">
                          <img src="/placeholder.svg?height=64&width=64" alt="Product" className="object-cover" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">스마트 워치</p>
                          <p className="text-sm text-gray-500">모델: X3 / 색상: 실버</p>
                          <div className="flex justify-between mt-1">
                            <p className="text-sm">₩159,000</p>
                            <p className="text-sm">수량: 1개</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button type="button" className="px-3 py-1 border rounded text-sm hover:bg-gray-100">
                    주문 상세 보기
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Security 탭 */}
        {tab === "security" && (
          <div className="mb-8 rounded-lg border border-font/30 bg-white shadow-sm">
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
