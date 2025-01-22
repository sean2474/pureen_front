export default function Footer() {
  return (
    <footer className="bg-gray-100 py-8">
      <div className="max-w-screen-xl mx-auto px-4 divide-y divide-gray-300 text-xs lg:text-sm">
        {/* 상단 메뉴 (HOME, 개인정보취급방침 등) */}
        <nav className="mb-6 flex text-xs lg:text-sm divide-x divide-gray-300">
          <a href="#" className="px-2 hover:underline">HOME</a>
          <a href="#" className="px-2 hover:underline">개인정보취급방침</a>
          <a href="#" className="px-2 hover:underline">이용약관</a>
          <a href="#" className="px-2 hover:underline">진료 시간표</a>
          <a href="#" className="px-2 hover:underline">병원소개</a>
        </nav>

        {/* 2 x 5 그리드 */}
        <div className="w-full">
          <div className="grid grid-cols-[150px_auto] lg:grid-cols-[200px_auto] gap-y-2 gap-x-4 max-w-2xl py-6">
            <div className="font-semibold">COMPANY</div>
            <div>김연진의 퓨린피부과의원</div>

            <div className="font-semibold">TEL</div>
            <div>02-3477-7070</div>
            
            <div className="font-semibold">HOURS</div>
            <div>
              월 - 금 : 10:00 - 18:30 (점심시간 12:30 ~ 14:00)
              <br />
              토 : 10:00 - 15:00
            </div>
            
            <div className="font-semibold">BUSINESS LICENSE</div>
            <div>1141450602</div>
            
            <div className="font-semibold">ADDRESS</div>
            <div>
              06544 서울특별시 서초구 반포동 20-45 / 잠원로 24
              <br />
              반포자이프라자 4층
            </div>
          </div>
        </div>

        {/* 하단 카피라이트 영역 */}
        <div className="text-center py-6">
          <span>Copyright 김연진의 퓨린피부과의원 All right reserved</span>
          <span className="mx-2">/</span>
          <span>PURE SKIN GREEN DERMATOLOGY</span>
        </div>
      </div>
    </footer>
  );
}
