import { NaverMap } from "@/components/NaverMap";

export default function page() {
  return (
    <div className="pt-16 lg:pt-0 flex w-dvw flex-col lg:flex-row">
      <div className="h-[50svh] lg:h-svh w-full lg:w-1/2">
        <NaverMap />
      </div>
      <div className="w-full pt-16 lg:pt-44 lg:w-1/2 h-full flex flex-col px-10 items-center justify-center break-keep">
        <section className="w-3/4 min-w-96 h-full flex flex-col justify-center gap-3">
          <div className="text-3xl leading-tight">
            오시는 길
          </div>
          <div className="text-lg mt-2 text-pretty">
            7호선 반포역 3번 출구 바로 앞에 위치한 반포자이프라자(1층 스타벅스) 건물 4층에 퓨린피부과가 있습니다.
          </div>
          <div className="text-lg text-pretty">
            건물 내 엘리베이터가 여러 대 있으니 가까운 엘리베이터를 이용하시면 더욱 편리하게 방문하실 수 있습니다.
          </div>
          <div className="text-3xl leading-tight mt-8">
            주차장 안내
          </div>
          <div className="text-lg text-balanced">
            반포자이프라자 건물 조금 못 미친 우측에 반포자이아파트 입구(GATE2)가 있습니다. <br />
            아파트 입구(GATE2) 바로 왼편에 위치한 지하주차장 입구로 진입하시면 됩니다. <br />
            주차장은 고속버스터미널 버스전용 주차장 입구 맞은편에 위치해 있습니다. <br />
            공항버스정류장을 지나자마자 오른쪽으로 우회전하시면 지하주차장으로 연결됩니다. <br />
            상가를 지나치신 경우, 유턴 후 다시 찾아오셔야 합니다. <br />
          </div>
        </section>
      </div>
    </div>
  )
}
