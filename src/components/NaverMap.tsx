"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapNaver } from "@/types/map";
import { Coordinates } from "@/types/store";

// 원하는 초기값
const INITIAL_CENTER: Coordinates = [37.5071156980651, 127.009873208557];
const INITIAL_ZOOM = 16;

/** 지도 컴포넌트 Props */
type Props = {
  mapId?: string;
  onMapLoad?: (map: MapNaver) => void;
};

export function NaverMap({
  mapId = "map",
  onMapLoad,
}: Props) {
  const mapRef = useRef<MapNaver | null>(null);
  // 스크립트가 로드됐는지 여부를 추적
  const [scriptLoaded, setScriptLoaded] = useState(false);

  // -----------------------
  // (1) 스크립트 로드 로직
  // -----------------------
  useEffect(() => {
    // 이미 로드된 스크립트가 있으면 중복 추가하지 않도록 방어
    if (document.getElementById("naver-map-script")) {
      setScriptLoaded(true);
      return;
    }

    // <script> 태그를 동적으로 생성
    const script = document.createElement("script");
    script.id = "naver-map-script";
    // Make sure to use the client ID only if it's defined
    const clientId = process.env.NEXT_PUBLIC_NAVER_CLIENT_ID || '';
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${clientId}`;
    script.onload = () => {
      setScriptLoaded(true); // 스크립트 로딩 완료
    };
    document.head.appendChild(script);

    return () => {
      // 필요하다면 언마운트 시 스크립트 제거
      // document.head.removeChild(script);
    };
  }, []);

  // -----------------------
  // (2) 맵 초기화 로직
  // -----------------------
  // scriptLoaded가 true가 된 뒤, window.naver가 존재할 때만 initMap 실행
  useEffect(() => {
    if (!scriptLoaded) return;
    if (!window.naver) return;

    // 이미 맵이 만들어져 있다면 중복 생성 방지
    if (mapRef.current) return;

    // 맵 옵션 설정
    const mapOptions = {
      center: new window.naver.maps.LatLng(...INITIAL_CENTER),
      zoom: INITIAL_ZOOM,
      minZoom: 9,
      scaleControl: false,
      mapDataControl: false,
      logoControlOptions: {
        position: window.naver.maps.Position.BOTTOM_LEFT,
      },
    };

    // 맵 인스턴스 생성
    const map = new window.naver.maps.Map(mapId, mapOptions);

    // 마커 추가
    new window.naver.maps.Marker({
      position: new window.naver.maps.LatLng(37.5071156980651, 127.009873208557),
      map,
      title: "김연진의 퓨린피부과의원",
      icon: {
        url: "/map/map_pin.png",
        size: new window.naver.maps.Size(200, 50),
        scaledSize: new window.naver.maps.Size(200, 50),
        origin: new window.naver.maps.Point(0, 0),
        anchor: new window.naver.maps.Point(12, 37),
      },
    });

    // Ref에 보관, 필요하면 콜백으로 알림
    mapRef.current = map;
    onMapLoad?.(map);
  }, [scriptLoaded, mapId, onMapLoad]);

  // -----------------------
  // (3) 언마운트 시 맵 destroy
  // -----------------------
  useEffect(() => {
    return () => {
      try {
        // Check if the map and window.naver still exist before destroying
        if (mapRef.current && window.naver) {
          mapRef.current.destroy();
          mapRef.current = null;
        }
      } catch (error) {
        console.error("Error destroying map:", error);
      }
    };
  }, []);

  return (
    <div
      id={mapId}
      style={{
        width: "100%",
        height: "100%",
      }}
    />
  );
}
