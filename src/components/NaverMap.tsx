'use client';

import Script from "next/script";
import { useEffect, useRef } from "react";
import { Coordinates } from "@/types/store";
import { MapNaver } from "@/types/map";
import { INITIAL_CENTER, INITIAL_ZOOM } from "@/hooks/useMap";

type Props = {
    mapId?: string;
    initialCenter?: Coordinates;
    initialZoom?: number;
    onLoad?: (map: MapNaver) => void;
};

export const NaverMap = ({
    mapId = 'map',
    initialCenter = INITIAL_CENTER,
    initialZoom = INITIAL_ZOOM,
    onLoad,
}: Props) => {
    const mapRef = useRef<MapNaver | null>(null);

    const initializeMap = () => {
        const mapOptions = {
            center: new window.naver.maps.LatLng(...initialCenter),
            zoom: initialZoom,
            minZoom: 9,
            scaleControl: false,
            mapDataControl: false,
            logoControlOptions: {
                position: naver.maps.Position.BOTTOM_LEFT,
            },
        };
        //새로운 네이버 맵 인스턴스 생성 
        const map = new window.naver.maps.Map(mapId, mapOptions);

        new naver.maps.Marker({
            position: new naver.maps.LatLng(37.5071156980651, 127.009873208557),
            map: map,
            title: "김연진의 퓨린피부과의원",
            icon: {
                url: "/map/map_pin.png",
                size: new naver.maps.Size(200, 50),
                scaledSize: new naver.maps.Size(200, 50),
                origin: new naver.maps.Point(0, 0),
                anchor: new naver.maps.Point(12, 37),
            }
        })
        mapRef.current = map;

        if (onLoad) {
            onLoad(map);
        }
    };
    
    //맵이 unmount되었을 때 맵 인스턴스 destory하기 
    useEffect(() => {
        if (!mapRef.current) return ;
        return () => {
            mapRef.current?.destroy();
        };
    }, []);

    return (
        <>
            <Script
                strategy="afterInteractive"
                type = "text/javascript"
                src = {`https://openapi.map.naver.com/openapi/v3/maps.js?ncpClientId=${process.env.NEXT_PUBLIC_NAVER_CLIENT_ID}`}
                onReady = {initializeMap}
            />
            <div id = {mapId} style = {{width : '100%', height: '100%'}}/>
        </>
    )
}