import { useState } from "react";
import type { Festival } from "../types";
import { FESTIVALS } from "../data";
import { SCHEDULE } from "../schedule";
import { byUpcoming, getStatus, koreaToday } from "../lib/season";
import { realPhoto } from "../lib/images";
import { useTranslation } from "../context/LanguageContext";
import { PageLink } from "../context/NavContext";
import FestivalGallery, { useFestivalDates } from "./FestivalRow";
import { PhotoFigure } from "./Photo";
import HwacheonGuide from "./HwacheonGuide";
import ShareButton from "./ShareButton";
import { Block, buttonClass, Facts, linkClass } from "./ui";

export interface FestivalTransitAndDetailInfo {
  admissionFee: string;
  bestTimeOfDay: string;
  detailedStory: string;
  localFood: string;
  visitorTip: string;
  mapSearchKeyword: string;
  transit: {
    trainOrSubway: string;
    expressBus: string;
    localConnection: string;
    transitTip: string;
  };
  itinerary: {
    step1: string;
    step2: string;
    step3: string;
  };
}

export const FESTIVAL_DETAILED_GUIDES: Record<string, FestivalTransitAndDetailInfo> = {
  jinhae: {
    admissionFee: "무료 입장 (일부 체험 부스 및 군항 투어 프로그램 별도)",
    bestTimeOfDay: "오전 9:00 ~ 밤 21:00 (여좌천 별빛축제는 일몰 후 점등)",
    detailedStory:
      "진해군항제는 1952년 북원로터리에 이순신 장군 동상을 세우고 추모제를 연 데서 시작됐어요. 여좌천과 경화역에서 벚꽃을 볼 수 있고, 해군사관학교와 해군진해기지사령부 개방 행사도 열려요. 진해 시내에는 왕벚나무 36만 그루가 심겨 있어요.",
    localFood: "진해 벚꽃빵, 진해콩 과자, 충무김밥, 창원 아구찜",
    visitorTip: "주말 오전 11시 이후에는 차량 정체가 심해요. 창원중앙역이나 마산역에서 시내버스를 타세요.",
    mapSearchKeyword: "창원시 진해구 여좌천 로망스다리 (Yeojwacheon Romance Bridge, Jinhae)",
    transit: {
      trainOrSubway:
        "서울역/동대구역 등 주요 역에서 KTX 탑승 후 [창원중앙역] 또는 [마산역] 하차 (서울역 기준 약 3시간 소요). 역 광장에서 진해행 급행버스 또는 축제 셔틀버스 환승.",
      expressBus:
        "서울남부터미널 또는 동서울터미널에서 [진해시외버스터미널]행 시외/고속버스 탑승 (약 4시간 20분 소요). 부산 서부버스터미널(사상)에서는 진해행 시외버스가 15~20분 간격으로 운행되며 약 1시간 소요됩니다.",
      localConnection:
        "창원중앙역에서 시내버스 315번·752번 탑승 또는 마산역에서 162번·760번 버스 탑승 후 [진해역(여좌천)] 정류장 하차 후 도보 3분. 축제 주말 기간에는 임시 블루/그린/레드 노선 무료 셔틀버스가 시내 주요 지점을 순환합니다.",
      transitTip:
        "부산 김해국제공항이나 부산 사상역(서부버스터미널)에서 출발하면 시외버스로 50~60분 만에 진해 여좌천 입구 인근에 도착할 수 있어 외국인 여행자에게도 매우 편리합니다.",
    },
    itinerary: {
      step1: "오전: 경화역 공원 철길에서 벚꽃과 기차 촬영",
      step2: "오후: 중원로터리 군악의장페스티벌 관람",
      step3: "야간: 여좌천 로망스다리 주변 산책",
    },
  },
  "yeouido-flower": {
    admissionFee: "무료 입장",
    bestTimeOfDay: "오전 10:00 ~ 밤 22:00 (야간 경관 조명 상시 운영)",
    detailedStory:
      "여의도 봄꽃축제는 윤중로, 지금의 여의서로에서 열려요. 길을 따라 왕벚나무와 진달래, 개나리를 볼 수 있고 한강공원에서는 버스킹 공연도 즐길 수 있어요. 여의서로 구간은 1.7km예요.",
    localFood: "한강 즉석 라면, 푸드트럭 스테이크, 닭강정, 치킨과 맥주",
    visitorTip: "축제 기간에는 윤중로 주변 차량 통행이 통제돼요. 지하철 5호선이나 9호선을 이용하세요.",
    mapSearchKeyword: "서울 영등포구 여의서로 (국회의사당 뒤편 윤중로 벚꽃길)",
    transit: {
      trainOrSubway:
        "서울 지하철 9호선 [국회의사당역] 1번 또는 6번 출구에서 도보 5분 / 지하철 5호선 [여의나루역] 1번 또는 2번 출구에서 한강공원 산책로를 따라 도보 10분.",
      expressBus:
        "지방에서 방문 시 서울고속버스터미널(경부/호남선) 하차 후 지하철 9호선 급행열차로 환승하여 [국회의사당역]까지 약 15분 만에 직통 이동 가능.",
      localConnection:
        "서울 시내버스 153번, 162번, 261번, 362번, 461번, 753번 탑승 후 [국회의사당] 또는 [여의도순복음교회] 정류장 하차 후 도보 5분.",
      transitTip:
        "꽃구경 후 여의나루역이 매우 혼잡할 때는 인근 9호선 [당산역] 또는 5호선 [여의도역]까지 도보(약 15분)로 이동해 탑승하시면 훨씬 쾌적하게 귀가할 수 있습니다.",
    },
    itinerary: {
      step1: "오후: 국회의사당역에서 여의서로를 따라 산책",
      step2: "일몰: 여의도 한강공원 물빛광장에서 노을 감상",
      step3: "야간: 윤중로 밤벚꽃길 산책과 버스킹 관람",
    },
  },
  "gurye-sansuyu": {
    admissionFee: "무료 입장",
    bestTimeOfDay: "오전 9:00 ~ 오후 18:00 (오전 햇살이 비칠 때 황금빛이 가장 선명함)",
    detailedStory:
      "구례군 산동면에는 산수유나무가 모여 있어요. 3월 중순이면 마을 돌담길과 계곡 주변에서 산수유꽃을 볼 수 있어요. 상위마을과 하위마을, 반곡마을을 잇는 옛 돌담길도 걸을 수 있어요.",
    localFood: "산수유 막걸리, 산수유 차, 지리산 산채비빔밥, 구례 다슬기 수제비",
    visitorTip: "산책로에 오르막과 돌길이 있어요. 편한 운동화를 신으세요.",
    mapSearchKeyword: "전남 구례군 산동면 지리산온천관광단지 (구례 산수유꽃축제장)",
    transit: {
      trainOrSubway:
        "용산역 또는 서울역에서 전라선 KTX 탑승 후 [구례구역] 하차 (약 2시간 20분 소요). 구례구역에서 구례공영버스터미널 경유 산동면(지리산온천)행 농어촌 버스 환승.",
      expressBus:
        "서울남부터미널에서 [구례공영버스터미널]행 시외버스 탑승 (약 3시간 30분 소요). 부산 사상터미널이나 광주 유스퀘어에서도 구례행 직통 시외버스가 운행됩니다.",
      localConnection:
        "구례공영버스터미널에서 [산동(지리산온천/상위마을)] 방면 군내버스가 약 30~40분 간격으로 운행(약 25분 소요)되며, 축제 기간에는 구례구역·터미널에서 축제장까지 임시 셔틀버스가 증편됩니다.",
      transitTip:
        "축제장 중심인 '관산리 주행사장'에서 내린 뒤 '반곡마을(대음교)'에서 '상위마을'까지 이어지는 산수유 꽃담길 데크로드를 따라 걸으시면 차 막힘 없이 절경을 감상할 수 있습니다.",
    },
    itinerary: {
      step1: "오전: 상위마을 전망대에서 산수유 군락 감상",
      step2: "오후: 반곡마을 계곡 데크길과 돌담길 걷기",
      step3: "저녁: 지리산 온천지구에서 온천욕",
    },
  },
  "taean-tulip": {
    admissionFee: "유료 입장 (성인 기준 약 14,000원, 온라인 사전 예매 시 할인)",
    bestTimeOfDay: "오후 14:00 ~ 밤 21:00 (꽃지해수욕장 일몰과 야간 빛축제를 함께 관람)",
    detailedStory:
      "태안 세계튤립꽃박람회는 안면도 꽃지해수욕장 일대에서 열려요. 여러 품종의 튤립과 꽃지해변의 할미·할아비바위를 볼 수 있어요. 박람회에는 튤립 200만 송이가 전시돼요.",
    localFood: "태안 게국지, 간장게장, 양념게장, 안면도 대하구이",
    visitorTip: "오후에 튤립 정원을 둘러본 뒤 해 질 무렵 꽃지해변에서 낙조를 감상하세요.",
    mapSearchKeyword: "충남 태안군 안면읍 꽃지해안공원 (코리아플라워파크)",
    transit: {
      trainOrSubway:
        "용산역에서 장항선 새마을호/무궁화호 탑승 후 [홍성역] 하차 (약 2시간 소요) → 홍성종합터미널에서 안면도(승언리)행 시외버스로 환승.",
      expressBus:
        "서울센트럴시티(호남선) 또는 서울남부터미널에서 [태안터미널] 또는 [안면도버스터미널]행 직통 고속/시외버스 탑승 (약 2시간 20분 ~ 2시간 50분 소요).",
      localConnection:
        "태안공영버스터미널에서 안면도 방면 좌석버스(1000번, 1001번) 탑승 후 안면터미널 경유 [꽃지해수욕장(코리아플라워파크)] 정류장 하차 (도보 3분).",
      transitTip:
        "서울남부터미널에서 '안면도(꽃지해수욕장 경유)' 시외버스를 이용하면 환승 없이 축제장 바로 앞 정류장까지 한 번에 도착할 수 있어 가장 편리합니다.",
    },
    itinerary: {
      step1: "오후: 전망대와 튤립 정원 둘러보기",
      step2: "일몰: 꽃지해수욕장에서 낙조 감상",
      step3: "저녁: 안면도에서 게국지 먹기",
    },
  },
  "nonsan-strawberry": {
    admissionFee: "무료 입장 (딸기 수확 체험 및 디저트 만들기 프로그램 별도)",
    bestTimeOfDay: "오전 10:00 ~ 오후 19:00",
    detailedStory:
      "논산 딸기축제에서는 논산 딸기를 맛보고 농장에서 딸기를 딸 수 있어요. 딸기 케이크와 찹쌀떡 만들기 체험도 마련돼요. 킹스베리와 비타베리, 설향 등 여러 품종을 만날 수 있어요.",
    localFood: "논산 킹스베리 생딸기, 딸기 찹쌀떡, 딸기 오믈렛, 강경 젓갈 백반",
    visitorTip: "딸기 수확 체험은 오전에 먼저 참여하세요. 오전 시간대에 크고 싱싱한 딸기가 많아요.",
    mapSearchKeyword: "충남 논산시 시민운동장 및 논산시민가족공원 (논산딸기축제장)",
    transit: {
      trainOrSubway:
        "용산역 또는 서울역에서 호남선 KTX 탑승 후 [논산역] 또는 [계룡역] 하차 (약 1시간 30분 ~ 1시간 50분 소요). ITX-새마을/무궁화호도 논산역에 다수 정차합니다.",
      expressBus:
        "서울센트럴시티터미널(호남선)에서 [논산고속버스터미널]행 고속버스 탑승 (약 2시간 10분 소요, 30~40분 간격 운행).",
      localConnection:
        "논산역 및 논산고속/시외버스터미널에서 축제장(논산시민가족공원)까지 시내버스(101번, 201번 등) 또는 축제 무료 순환 셔틀버스로 약 10분 소요 (도보 이동 시에도 약 20~25분 거리).",
      transitTip:
        "KTX 논산역 광장에 내리면 바로 축제장행 무료 순환 셔틀버스 정류장이 운영되므로 기차 시간표에 맞춰 이동하기 매우 좋습니다.",
    },
    itinerary: {
      step1: "오전: 딸기 농장에서 딸기 수확과 시식 체험",
      step2: "오후: 딸기 디저트 만들기 체험과 직거래 장터 구경",
      step3: "저녁: 탑정호 출렁다리 야경 감상",
    },
  },
  "hampyeong-butterfly": {
    admissionFee: "유료 입장 (성인 기준 약 7,000원, 함평사랑상품권 페이백 혜택 제공)",
    bestTimeOfDay: "오전 10:00 ~ 오후 17:00 (나비가 활발히 날아다니는 따뜻한 낮 시간대 추천)",
    detailedStory:
      "함평 나비대축제는 함평엑스포공원 일대에서 열려요. 나비·곤충 생태관과 야외 나비 날리기 체험, 황금박쥐 전시관을 둘러볼 수 있어요. 축제장에는 유채꽃과 자운영 들판도 있어요.",
    localFood: "함평 한우 생비빔밥, 함평 천지한우 구이, 단호박 식혜, 갯벌 낙지 초무침",
    visitorTip: "야외 나비 날리기 체험은 정해진 시간에 선착순으로 진행돼요. 입장하면 먼저 체험 시간표를 확인하세요.",
    mapSearchKeyword: "전남 함평군 함평읍 함평엑스포공원 (함평나비대축제장)",
    transit: {
      trainOrSubway:
        "용산역 또는 서울역에서 호남선 KTX 탑승 후 [나주역] 또는 [광주송정역] 하차 (약 1시간 50분 소요), 또는 무궁화호/ITX 탑승 후 [함평역] 하차.",
      expressBus:
        "서울센트럴시티터미널(호남선)에서 [함평버스터미널]행 직통 고속버스 탑승 (약 3시간 40분 소요), 또는 [광주 유스퀘어] 하차 후 함평행 직행 시외버스 환승(약 40분 소요).",
      localConnection:
        "함평역에서 500번 농어촌 버스(또는 축제 셔틀버스) 탑승 시 함평엑스포공원까지 약 10분 소요. 함평버스터미널에서는 축제장까지 도보 약 10~15분 또는 시내버스로 3분 거리입니다.",
      transitTip:
        "축제 기간에는 호남선 KTX 일부 열차가 [함평역]에 임시 정차하며, 함평역과 엑스포공원을 잇는 무료 셔틀버스가 열차 도착 시간에 맞춰 운행됩니다.",
    },
    itinerary: {
      step1: "오전: 나비·곤충 생태관 관람과 나비 날리기 체험",
      step2: "오후: 황금박쥐 전시관과 다육식물관 관람",
      step3: "저녁: 함평 한우 생비빔밥 맛보기",
    },
  },
  "boseong-tea": {
    admissionFee: "행사장 무료 (대한다원 녹차밭 입장료 성인 기준 약 4,000원 별도)",
    bestTimeOfDay: "오전 8:30 ~ 오후 17:00 (이른 아침 안개 낀 녹차밭 풍경이 가장 아름다움)",
    detailedStory:
      "보성다향대축제는 5월 초에 열려요. 삼나무 숲길을 걷고 녹차밭을 둘러보거나 햇차 잎을 따서 덖는 제다 체험을 할 수 있어요. 보성은 산비탈을 따라 차밭이 이어져 있어요.",
    localFood: "보성 녹차 아이스크림, 녹차 츄러스, 녹차 먹인 보성 녹돈 삼겹살, 벌교 꼬막정식",
    visitorTip: "대한다원 중앙 계단은 경사가 있어요. 천천히 산책로를 따라 걸어보세요.",
    mapSearchKeyword: "전남 보성군 보성읍 한국차문화공원 및 대한다원 (보성다향대축제장)",
    transit: {
      trainOrSubway:
        "용산역/서울역에서 KTX 탑승 후 [광주송정역] 또는 [순천역] 하차 → 경전선 무궁화호 또는 시외버스로 환승하여 [보성역] 하차.",
      expressBus:
        "서울센트럴시티에서 [보성버스터미널]행 고속버스 탑승 (약 4시간 30분 소요), 또는 광주 유스퀘어(종합버스터미널)에서 보성행 시외버스 탑승 (약 1시간 10분 소요, 수시 운행).",
      localConnection:
        "보성역 또는 보성버스터미널에서 [대한다원(한국차문화공원)/율포] 방면 군내버스가 약 30~40분 간격으로 운행되며 약 15분 소요됩니다.",
      transitTip:
        "광주송정역(KTX)에서 내려 광주 유스퀘어 또는 효천역 경유 시외버스를 타거나, 순천역(KTX)에서 보성행 버스를 이용하면 당일치기나 1박 2일 남도 여행 코스로 연결하기 좋습니다.",
    },
    itinerary: {
      step1: "오전: 삼나무 숲길 산책과 햇차 잎 따기 체험",
      step2: "오후: 한국차박물관 다례 체험과 녹차 아이스크림 맛보기",
      step3: "저녁: 율포해수욕장 해수녹차센터 노천탕 이용",
    },
  },
  "jeju-fire": {
    admissionFee: "무료 입장",
    bestTimeOfDay: "오후 14:00 ~ 밤 21:00 (해 질 무렵 횃불 대행진과 야간 공연이 하이라이트)",
    detailedStory:
      "제주 농민들은 겨울이 끝날 무렵 밭의 묵은 풀을 태워 해충을 없애곤 했어요. 제주들불축제는 방애라고 불린 이 풍습에서 시작됐어요. 최근에는 오름에 불을 놓는 대신 조명과 미디어아트를 쓰고, 민속놀이와 음악도 즐길 수 있어요.",
    localFood: "제주 흑돼지 구이, 고기국수, 빙떡, 한라봉 주스",
    visitorTip: "새별오름 일대는 해 질 무렵 바람이 강하고 기온이 내려가요. 방풍 재킷이나 따뜻한 외투를 챙기세요.",
    mapSearchKeyword: "제주특별자치도 제주시 애월읍 봉성리 새별오름 (제주들불축제장)",
    transit: {
      trainOrSubway:
        "김포국제공항·김해공항 등 전국 공항에서 항공편으로 [제주국제공항] 도착 (김포 출발 기준 약 1시간 10분 소요).",
      expressBus:
        "제주국제공항 1층 5번 게이트 앞 버스정류장에서 평화로 경유 급행버스 [151번, 152번] 또는 간선버스 [251번, 252번, 253번, 254번, 282번] 탑승.",
      localConnection:
        "위 버스 탑승 후 [화전마을] 또는 [새별오름] 정류장 하차 (제주공항에서 약 35~40분 소요). 축제 기간에는 제주종합경기장 및 서귀포 제2청사에서 새별오름 축제장까지 직통 무료 셔틀버스가 수시 운행됩니다.",
      transitTip:
        "축제 당일에는 새별오름 진입로의 일반 차량 정체가 심하므로, 제주시내(종합경기장) 환승 주차장에서 출발하는 축제 전용 무료 셔틀버스를 이용하시면 전용 차로로 빠르게 입장할 수 있습니다.",
    },
    itinerary: {
      step1: "오후: 새별오름 능선 산책로 걷기",
      step2: "초저녁: 집줄놓기와 민속놀이 관람, 먹거리 장터 방문",
      step3: "저녁: 오름 조명·미디어아트와 음악 감상",
    },
  },
  boryeong: {
    admissionFee: "일반 구역 무료 (머드체험존 유료 입장권 성인 기준 약 10,000~14,000원)",
    bestTimeOfDay: "오전 10:00 ~ 밤 22:00 (낮에는 머드 체험, 밤에는 K-POP 및 EDM 해변 콘서트)",
    detailedStory:
      "보령머드축제는 대천해수욕장 인근 갯벌에서 채취한 머드를 활용해요. 머드탕과 슬라이드, 머드 씨름, 바디페인팅을 체험할 수 있어요. 밤에는 공연과 해상 불꽃쇼가 열려요.",
    localFood: "대천 조개구이, 바지락 칼국수, 보령 간재미 무침, 해물파전",
    visitorTip: "머드 체험을 할 때는 여벌 옷과 수건, 스마트폰 방수팩, 아쿠아슈즈를 챙기세요.",
    mapSearchKeyword: "충남 보령시 대천해수욕장 머드광장 (Daecheon Beach Mud Square)",
    transit: {
      trainOrSubway:
        "용산역에서 장항선 새마을호 또는 무궁화호 탑승 후 [대천역] 직통 하차 (약 2시간 10분 ~ 2시간 40분 소요).",
      expressBus:
        "서울센트럴시티터미널(호남선) 또는 동서울터미널에서 [보령종합터미널(대천)]행 고속/시외버스 탑승 (약 2시간 10분 소요).",
      localConnection:
        "대천역 및 보령종합터미널 바로 앞 버스정류장에서 [대천해수욕장(머드광장)]행 시내버스(100번, 101번, 102번)가 10분 간격으로 수시 운행되며 약 15분 만에 해변 입구에 도착합니다.",
      transitTip:
        "용산역에서 출발하는 장항선 기차는 주말에 조기 매진되므로 코레일(Korail) 앱에서 왕복 기차표를 미리 예매하거나 서울센트럴시티 고속버스를 이용하세요.",
    },
    itinerary: {
      step1: "오전~오후: 머드탕과 머드 슬라이드 체험, 컬러 머드 페인팅",
      step2: "일몰: 대천해수욕장에서 노을 감상과 조개구이 식사",
      step3: "야간: 해변 특설무대 공연과 불꽃놀이 관람",
    },
  },
  "gangneung-danoje": {
    admissionFee: "무료 입장 (일부 전통 공예 체험 유료)",
    bestTimeOfDay: "오전 10:00 ~ 밤 21:30",
    detailedStory:
      "강릉단오제는 음력 5월 5일 단오를 전후해 남대천 단오장 일원에서 열리는 전통 민속 축제예요. 제례와 관노가면극을 보고 창포물 머리 감기와 그네뛰기도 체험할 수 있어요. 2005년 유네스코 인류무형문화유산에 등재됐어요.",
    localFood: "강릉 수리취떡, 단오 신주, 감자전, 초당 순두부",
    visitorTip: "단오문화관 인근에서 신주 시음과 수리취떡 맛보기 부스를 찾아보세요.",
    mapSearchKeyword: "강원특별자치도 강릉시 단오장길 (남대천 단오공원)",
    transit: {
      trainOrSubway:
        "서울역 또는 청량리역에서 강릉선 KTX-이음 탑승 후 [강릉역] 하차 (청량리역 기준 약 1시간 40분, 서울역 기준 약 2시간 소요).",
      expressBus:
        "서울고속버스터미널(경부영동선) 또는 동서울터미널에서 [강릉고속/시외버스터미널]행 고속버스 탑승 (약 2시간 40분 소요).",
      localConnection:
        "강릉역에서 남대천 단오장(축제장)까지는 약 1.8km 거리로 도보 20분 또는 시내버스(202번, 222번, 302번 등)로 7분 소요. 강릉고속버스터미널에서도 시내버스로 약 10분 거리입니다.",
      transitTip:
        "강릉역에서 남대천 산책로를 따라 걸으면 시원한 강바람을 맞으며 도보로도 쉽게 단오장 입구에 도착할 수 있습니다.",
    },
    itinerary: {
      step1: "오전: 단오문화관 앞에서 창포물 머리 감기 체험",
      step2: "오후: 관노가면극과 단오굿, 전통 씨름 경기 관람",
      step3: "야간: 남대천변 전통 난장 구경과 소원등 달기",
    },
  },
  "daegu-chimaek": {
    admissionFee: "무료 입장 (프리미엄 사전 예약 테이블존 및 식음료 별도)",
    bestTimeOfDay: "오후 17:00 ~ 밤 22:00 (무더위가 가시는 저녁 시간대가 메인 피크)",
    detailedStory:
      "대구 치맥페스티벌은 두류공원 일대에서 치킨과 맥주를 즐기는 축제예요. 야외에서 치맥을 먹고 EDM과 힙합 공연을 볼 수 있어요. 얼음물에 발을 담그는 아이스 펍도 마련돼요.",
    localFood: "대구 똥집튀김, 순살 치킨, 양념 치킨, 수제 생맥주",
    visitorTip: "맥주를 사려면 성인 인증이 필요해요. 여권을 챙기세요.",
    mapSearchKeyword: "대구광역시 달서구 공원순환로 36 두류공원 (코오롱야외음악당 및 두류야구장)",
    transit: {
      trainOrSubway:
        "서울역/부산역 등에서 경부선 KTX/SRT 탑승 후 [동대구역] 하차 (서울역 기준 약 1시간 45분 소요) → 대구 지하철 1호선 탑승 후 [반월당역]에서 2호선으로 환승하여 [두류역] 하차.",
      expressBus:
        "전국 각지에서 [동대구터미널] 또는 [서대구고속버스터미널] 하차 후 지하철 2호선 연계 이동.",
      localConnection:
        "대구 지하철 2호선 [두류역] 14번 출구에서 축제장(두류공원 시민광장)까지 도보 약 5~7분 거리로 지하철 접근성이 매우 뛰어납니다. 시내버스 503번, 623번, 653번, 순환3번 등도 두류공원 앞에 정차합니다.",
      transitTip:
        "음주를 동반하는 축제 특성상 자가용 대신 대구 지하철 2호선(두류역·감삼역)을 이용하시는 것이 가장 안전하고 빠릅니다.",
    },
    itinerary: {
      step1: "오후 5시: 두류역에서 내려 성인 인증 팔찌 받기",
      step2: "저녁 7시: 치킨과 대구 똥집튀김, 생맥주 먹기",
      step3: "밤 9시: 메인 스테이지 공연과 9시 9분 건배 타임 참여",
    },
  },
  "buyeo-lotus": {
    admissionFee: "무료 입장",
    bestTimeOfDay: "오전 8:00 ~ 오전 11:00 (연꽃 만개 시간) 및 밤 19:30 ~ 22:00 (야간 미디어아트)",
    detailedStory:
      "부여 궁남지에서 열리는 여름 꽃 축제예요. 연못에서 백련과 홍련, 수련 등 연꽃을 볼 수 있어요. 궁남지는 우리나라 최초의 인공 정원으로 알려져 있어요.",
    localFood: "부여 연잎밥 정식, 연잎 차, 연꽃 아이스크림, 백마강 참게 매운탕",
    visitorTip: "연꽃 사진은 오전에 찍고, 밤에는 야간 조명을 둘러보세요.",
    mapSearchKeyword: "충남 부여군 부여읍 궁남로 52 서동공원(궁남지)",
    transit: {
      trainOrSubway:
        "용산역에서 호남선 KTX 탑승 후 [공주역] 또는 장항선 열차로 [논산역] 하차 (약 1시간 10분~1시간 40분 소요). 역에서 부여행 시외/농어촌 버스 환승.",
      expressBus:
        "서울남부터미널에서 [부여시외버스터미널]행 직통 시외버스 탑승 (약 2시간 소요, 30~40분 간격 운행).",
      localConnection:
        "부여시외버스터미널에서 궁남지(서동공원)까지는 약 1.2km 거리로 도보 약 15분 소요되며, 축제 기간에는 터미널·정림사지·궁남지를 잇는 무료 순환 셔틀버스가 수시 운행됩니다.",
      transitTip:
        "서울남부터미널에서 부여행 직통버스를 타면 터미널에서 걸어서도 궁남지와 정림사지 오층석탑을 모두 둘러볼 수 있어 뚜벅이 여행자에게 최적의 코스입니다.",
    },
    itinerary: {
      step1: "오전: 궁남지 연꽃 단지를 걷고 포룡정 다리 건너기",
      step2: "오후: 궁남지 카누 체험과 연잎밥 정식 먹기",
      step3: "야간: 포룡정 수상 무대 공연과 궁남지 야간 산책",
    },
  },
  "muju-firefly": {
    admissionFee: "행사장 무료 (야간 반딧불이 신비탐사 셔틀 프로그램은 사전 온라인 유료 예약 필수)",
    bestTimeOfDay: "오후 16:00 ~ 밤 22:00 (반딧불이 탐사는 밤 20:00 이후 진행)",
    detailedStory:
      "무주에서 열리는 환경·생태 축제예요. 밤에 남대천과 숲에서 반딧불이를 관찰할 수 있어요. 무주의 반딧불이와 그 서식지는 천연기념물 제322호예요.",
    localFood: "무주 어죽, 덕유산 산채비빔밥, 천마 국수, 머루 와인",
    visitorTip: "반딧불이 신비탐사는 사전 예약한 전용 셔틀버스로 이동해요.",
    mapSearchKeyword: "전북특별자치도 무주군 무주읍 한풍루로 326-17 등나무운동장",
    transit: {
      trainOrSubway:
        "서울역에서 경부선 KTX 또는 ITX-새마을호 탑승 후 [대전역] 또는 [영동역] 하차. 영동역이나 대전복합터미널에서 무주행 시외버스 환승.",
      expressBus:
        "서울남부터미널에서 [무주공용버스터미널]행 시외버스 직통 탑승 (약 2시간 30분 소요). 대전복합터미널에서는 무주행 버스가 약 40~50분 소요됩니다.",
      localConnection:
        "무주공용버스터미널에서 주행사장인 [등나무운동장] 및 [남대천 일원]까지는 도보 약 7~10분 거리로 매우 가깝습니다.",
      transitTip:
        "야간 반딧불이 신비탐사 셔틀버스는 무주읍 주행사장(또는 P1·P2 임시승강장)에서 출발하므로 대중교통으로 무주터미널에 도착한 뒤 바로 이용하실 수 있습니다.",
    },
    itinerary: {
      step1: "오후: 무주 반디랜드 곤충박물관과 천문과학관 관람",
      step2: "초저녁: 남대천 섶다리 밟기와 낙화놀이 감상",
      step3: "밤 8시: 탐사 셔틀버스로 야간 반딧불이 신비탐사",
    },
  },
  "bonghwa-euno": {
    admissionFee: "행사장 무료 (은어 반두잡이·맨손잡이 체험권 성인 기준 약 10,000~12,000원)",
    bestTimeOfDay: "오전 10:00 ~ 밤 21:00",
    detailedStory:
      "봉화 은어축제는 내성천에서 은어를 주제로 열리는 여름 생태 체험 축제예요. 강물에서 그물(반두)이나 맨손으로 은어를 잡아볼 수 있어요. 잡은 은어는 현장 숯불 구이장에서 소금구이로 먹을 수 있어요.",
    localFood: "봉화 은어 숯불 소금구이, 은어 튀김, 은어 돌솥밥, 봉화 솔잎 한우",
    visitorTip: "은어 잡기 체험에는 미끄럼 방지 아쿠아슈즈와 챙이 넓은 모자를 준비하세요.",
    mapSearchKeyword: "경북 봉화군 봉화읍 내성천 체육공원 (봉화은어축제장)",
    transit: {
      trainOrSubway:
        "청량리역에서 중앙선 KTX-이음 탑승 후 [영주역] 하차 (약 1시간 40분 소요) → 영주역/영주터미널에서 봉화행 무궁화호 또는 시내버스(33번)로 환승하여 약 20분 이동.",
      expressBus:
        "동서울종합터미널에서 [봉화공용버스터미널]행 시외버스 직통 탑승 (약 2시간 50분 소요), 또는 [영주종합터미널] 하차 후 봉화행 시내버스(33번) 환승.",
      localConnection:
        "봉화역(문단역) 또는 봉화공용버스터미널에서 내성천 은어축제장까지는 도보 약 5~10분 거리로 바로 연결됩니다.",
      transitTip:
        "청량리역에서 KTX-이음을 타고 영주역에 내린 뒤 영주~봉화 간 33번 좌석버스를 타면 내성천 다리 바로 앞에 하차할 수 있어 빠르고 편리합니다.",
    },
    itinerary: {
      step1: "오전: 내성천에서 은어 반두잡이와 맨손잡이 체험",
      step2: "점심: 잡은 은어를 숯불 구이장에서 소금구이로 먹기",
      step3: "오후~야간: 내성천 워터파크 물놀이와 음악 콘서트 관람",
    },
  },
  andong: {
    admissionFee: "축제장 일반 구역 무료 (탈춤공연장 주공연 및 하회마을 입장권 별도)",
    bestTimeOfDay: "오전 10:00 ~ 밤 21:30 (토·일요일 저녁 하회마을 선유줄불놀이는 필수 관람)",
    detailedStory:
      "안동국제탈춤페스티벌은 옛 안동역과 탈춤공원, 하회마을 일원에서 열리는 전통 예술 축제예요. 하회별신굿탈놀이와 한국 각지의 탈춤, 여러 나라의 민속 가면무용을 볼 수 있어요. 하회별신굿탈놀이는 유네스코 인류무형문화유산에 등재된 한국의 탈춤 가운데 하나예요.",
    localFood: "안동 찜닭, 안동 간고등어 정식, 안동 한우 갈비, 헛제삿밥",
    visitorTip: "선유줄불놀이는 축제 기간 중 지정된 저녁에 진행되니 일정을 확인하세요.",
    mapSearchKeyword: "경북 안동시 육사로 239 탈춤공원 및 구 안동역 일원",
    transit: {
      trainOrSubway:
        "청량리역(또는 서울역)에서 중앙선 KTX-이음 탑승 후 [안동역] 하차 (약 2시간 소요).",
      expressBus:
        "서울고속버스터미널(경부영동선) 또는 동서울터미널에서 [안동터미널]행 고속/시외버스 탑승 (약 2시간 40분 소요, 안동역 바로 옆에 위치).",
      localConnection:
        "KTX 안동역 및 안동버스터미널에서 주행사장(구 안동역·탈춤공원)까지는 시내버스(11번, 210번, 212번 등)로 약 15분 소요됩니다. 하회마을로 이동할 때는 안동역/터미널 앞에서 [210번] 시내버스를 타면 하회마을 입구까지 직통 운행합니다.",
      transitTip:
        "안동역과 안동버스터미널이 같은 광장에 붙어 있어 기차와 버스 환승이 매우 편리하며, 축제 기간에는 역과 축제장·하회마을을 잇는 셔틀버스가 증편됩니다.",
    },
    itinerary: {
      step1: "오전: 하회마을 방문과 하회별신굿탈놀이 관람",
      step2: "오후: 안동 구시장 찜닭골목에서 식사하고 탈춤공원 전시 관람",
      step3: "야간: 탈춤공원 공연 관람. 선유줄불놀이가 있는 날에는 하회마을에서 저녁까지 머무르기",
    },
  },
  "jinju-yudeung": {
    admissionFee: "무료 입장 (소망등 달기, 유등 띄우기, 부교 건너기 및 유람선 탑승은 소액 유료)",
    bestTimeOfDay: "오후 17:30 ~ 밤 23:00 (오후 18:00 일몰과 함께 남강 전체 유등 일제 점등)",
    detailedStory:
      "진주남강유등축제는 남강과 진주성 일원에서 열리는 야간 축제예요. 강에 띄운 유등과 진주성의 야경을 볼 수 있고, 부교를 건너며 남강을 둘러볼 수 있어요. 축제의 기원은 1592년 진주성 전투 때 남강에 유등을 띄운 일로 소개돼요.",
    localFood: "진주 냉면, 진주 육회비빔밥, 남강 장어구이, 수복빵",
    visitorTip: "남강 부교를 이용하려면 통합 이용권을 확인하세요.",
    mapSearchKeyword: "경남 진주시 남강로 626 진주성 및 남강 둔치 일원",
    transit: {
      trainOrSubway:
        "서울역에서 경전선 KTX 탑승 후 [진주역] 하차 (약 3시간 30분 소요). 부산 부전역·마산역에서도 기차로 편리하게 이동 가능합니다.",
      expressBus:
        "서울고속버스터미널 또는 서울남부터미널에서 [진주고속버스터미널] 또는 [진주시외버스터미널]행 버스 탑승 (약 3시간 30분 소요). 부산 사상터미널에서는 약 1시간 20분 소요.",
      localConnection:
        "진주고속버스터미널 및 진주시외버스터미널은 남강 축제장 바로 앞에 위치해 있어 하차 후 도보 5~10분이면 곧바로 남강 둔치와 진주성에 도착합니다! KTX 진주역에서는 시내버스(110번, 120번, 130번 등) 또는 무료 축제 셔틀버스로 약 15~20분 소요됩니다.",
      transitTip:
        "고속버스나 시외버스를 이용하시면 터미널에서 걸어서 5분 만에 바로 축제장 한복판으로 진입할 수 있어 대중교통 여행자에게 최고의 접근성을 자랑합니다.",
    },
    itinerary: {
      step1: "오후 4시: 국립진주박물관 관람 후 진주성 성곽 산책",
      step2: "저녁 6시: 남강 유등 점등식 감상과 소망 유등 띄우기",
      step3: "밤 8시: 남강 부교를 건너며 유등 관람",
    },
  },
  "gimje-horizon": {
    admissionFee: "무료 입장 (아궁이 쌀밥 짓기, 벼 베기 등 일부 농경 체험 유료)",
    bestTimeOfDay: "오전 10:00 ~ 밤 21:00",
    detailedStory:
      "김제 지평선 축제는 만경평야와 벽골제에서 열리는 농경 문화 축제예요. 벼 수확과 연날리기, 쌀밥 짓기 등을 체험할 수 있어요. 벽골제는 백제 시대에 축조된 저수지예요.",
    localFood: "김제 지평선 햅쌀 가마솥밥, 김제 한우 구이, 총체보리 한우 육회, 연잎 국수",
    visitorTip: "벽골제에서 해 질 무렵 들녘을 둘러보세요.",
    mapSearchKeyword: "전북특별자치도 김제시 부량면 벽골제로 442 벽골제관광지",
    transit: {
      trainOrSubway:
        "용산역에서 호남선 KTX 또는 ITX-새마을호 탑승 후 [김제역] 또는 [익산역] 하차 (용산~김제 KTX 약 1시간 40분 소요).",
      expressBus:
        "서울센트럴시티터미널(호남선)에서 [김제시외버스터미널]행 고속버스 탑승 (약 2시간 50분 소요).",
      localConnection:
        "김제역 및 김제터미널에서 벽골제 축제장까지 시내버스(18번, 19번, 22번 등) 또는 축제 기간 수시 운행하는 무료 셔틀버스로 약 15분 소요됩니다.",
      transitTip:
        "KTX 김제역 광장에서 출발하는 축제 전용 무료 순환 셔틀버스가 15~20분 간격으로 운행되어 렌터카 없이도 벽골제 정문까지 편안하게 이동할 수 있습니다.",
    },
    itinerary: {
      step1: "오전: 벽골제 유적 관람과 전통 농기구, 벼 베기 체험",
      step2: "오후: 벽골제 쌍룡 광장 퍼레이드 관람",
      step3: "저녁: 김제 햅쌀로 지은 가마솥밥 맛보기",
    },
  },
  "seoul-fireworks": {
    admissionFee: "무료 관람 (골든티켓 좌석 구역은 사전 추첨/예매)",
    bestTimeOfDay: "오후 14:00 ~ 밤 21:30 (메인 불꽃쇼는 보통 오후 19:00 ~ 20:40 진행)",
    detailedStory:
      "서울세계불꽃축제는 매년 10월 초 여의도 한강공원 일원에서 열려요. 여러 나라의 불꽃 팀이 한강 밤하늘에서 음악과 함께 불꽃쇼를 선보여요. 원효대교에서는 나이아가라 불꽃도 볼 수 있어요.",
    localFood: "치킨, 피자, 푸드트럭 간식, 한강 라면",
    visitorTip: "여의도 외에도 이촌 한강공원과 노들섬, 마포대교·한강대교 전망대에서 불꽃을 볼 수 있어요.",
    mapSearchKeyword: "서울 영등포구 여의동로 330 여의도 한강공원 (마포대교~원효대교 사이)",
    transit: {
      trainOrSubway:
        "서울 지하철 5호선 [여의나루역] 3번 출구 도보 5분 / 지하철 9호선 [샛강역] 또는 [여의도역]에서 도보 15분 / 지하철 1호선 [대방역]에서 도보 20분.",
      expressBus:
        "서울역·용산역(KTX) 또는 서울고속버스터미널 하차 후 지하철 1호선·5호선·9호선으로 10~15분 내 도착 가능.",
      localConnection:
        "불꽃쇼 종료 직후에는 인파 집중으로 인해 5호선 [여의나루역]이 일시 무정차 통과할 수 있으므로, 귀가 시에는 5·9호선 [여의도역], 9호선 [샛강역], 또는 1호선 [신길역/대방역]까지 걸어서 이동해 탑승하세요.",
      transitTip:
        "스마트폰에 '오렌지플레이(불꽃축제 공식 앱)'를 설치하면 멀리 떨어진 명당(이촌지구, 노들섬 등)에서도 불꽃쇼 배경 음악을 실시간 동기화로 들으며 감상할 수 있습니다.",
    },
    itinerary: {
      step1: "오후 3시: 여의도 한강공원에서 피크닉과 주간 행사 즐기기",
      step2: "오후 7시: 음악 불꽃쇼와 원효대교 나이아가라 불꽃 감상",
      step3: "오후 8시 40분: 애프터 DJ 공연 관람 후 역 방면으로 귀가",
    },
  },
  "busan-fireworks": {
    admissionFee: "백사장 일반 구역 무료 관람 (유료 R석/S석 의자 좌석은 사전 예매)",
    bestTimeOfDay: "오후 16:00 ~ 밤 21:30 (메인 불꽃쇼는 오후 19:00 또는 20:00 시작)",
    detailedStory:
      "부산 광안리해수욕장과 광안대교에서 열리는 불꽃축제예요. 광안대교와 바다를 배경으로 불꽃과 음악을 볼 수 있어요. 지름 400m 규모의 불꽃과 광안대교 상판 1km 구간의 나이아가라 불꽃이 펼쳐져요.",
    localFood: "광안리 민락회센터 활어회, 부산 돼지국밥, 씨앗호떡, 부산 어묵탕",
    visitorTip: "광안리 백사장 외에도 동백섬 누리마루, 이기대 수변공원, 황령산 봉수대에서 광안대교와 불꽃을 볼 수 있어요.",
    mapSearchKeyword: "부산광역시 수영구 광안해변로 219 광안리해수욕장",
    transit: {
      trainOrSubway:
        "서울역 등에서 경부선 KTX/SRT 탑승 후 [부산역] 하차 (약 2시간 30분 소요) → 부산역에서 지하철 1호선 탑승 후 [서면역]에서 2호선으로 환승하여 [광안역] 또는 [금련산역] 하차 (약 35분 소요).",
      expressBus:
        "부산종합버스터미널(노포역)에서 지하철 1호선 → 연산역(3호선) → 수영역(2호선) 환승 후 [광안역] 하차.",
      localConnection:
        "부산 지하철 2호선 [광안역] 3번·5번 출구 또는 [금련산역] 1번·3번 출구에서 광안리해수욕장 백사장까지 직선거리로 도보 약 7~10분 소요됩니다.",
      transitTip:
        "광안역보다 한 정거장 전인 [금련산역]에서 내려 바닷가로 걸어가시면 인파가 상대적으로 적어 백사장 남쪽 명당자리에 훨씬 수월하게 진입할 수 있습니다.",
    },
    itinerary: {
      step1: "오후: 광안리 해변 카페거리에서 커피 마시기",
      step2: "초저녁: 민락수변공원이나 회센터에서 활어회 맛보기",
      step3: "야간: 광안대교 미디어파사드와 해상 불꽃쇼 보기",
    },
  },
  "anseong-baudogi": {
    admissionFee: "무료 입장",
    bestTimeOfDay: "오전 10:00 ~ 밤 21:00",
    detailedStory:
      "바우덕이를 기리는 안성의 전통 민속 축제예요. 남사당놀이 공연과 조선 시대 장터를 볼 수 있어요. 바우덕이는 15세에 남사당패를 이끄는 꼭두쇠가 됐고, 경복궁을 다시 지을 때 일꾼들 앞에서 공연했어요.",
    localFood: "안성 장터국밥, 안성 한우 구이, 안성마춤 포도, 안성마춤 배 디저트",
    visitorTip: "바우덕이 줄타기 공연은 좌석이 빨리 차니 공연 시작 20분 전에는 자리에 앉아 두세요.",
    mapSearchKeyword: "경기 안성시 보개면 남사당로 198 안성맞춤랜드",
    transit: {
      trainOrSubway:
        "수도권 전철 1호선(경부선) 또는 SRT 이용 시 [평택역] 또는 [평택지제역] 하차 후 안성행 시내버스(70번, 370번, 380번) 환승.",
      expressBus:
        "서울고속버스터미널(경부선) 또는 서울남부터미널에서 [안성종합버스터미널]행 고속/시외버스 탑승 (약 1시간 ~ 1시간 15분 소요, 15~20분 간격 수시 운행).",
      localConnection:
        "안성종합버스터미널이 축제장(안성맞춤랜드)에서 약 2.5km 거리에 위치해 있어, 터미널 앞에서 축제 무료 순환 셔틀버스 또는 시내버스로 5~7분 만에 바로 도착합니다!",
      transitTip:
        "서울 강남(고속터미널/남부터미널)에서 안성종합버스터미널행 버스를 타면 1시간 남짓 만에 도착하며, 터미널 바로 앞에서 무료 셔틀버스가 수시로 축제장을 왕복합니다.",
    },
    itinerary: {
      step1: "오전: 안성맞춤랜드 남사당 공연장에서 줄타기와 버나돌리기 보기",
      step2: "오후: 안성 옛 장터 재현 거리 구경하고 장터국밥 먹기",
      step3: "저녁: 안성맞춤 천문과학관에서 별자리 관측하기",
    },
  },
  "cheongsong-apple": {
    admissionFee: "무료 입장",
    bestTimeOfDay: "오전 10:00 ~ 오후 20:00 (낮에는 사과 게임, 저녁에는 용전천 유등 야경)",
    detailedStory:
      "청송사과 수확을 기념하는 가을 축제예요. 사과 경매 같은 행사에 참여하고 청송 사과를 맛볼 수 있어요. 축제는 주왕산 인근에서 열려요.",
    localFood: "청송 꿀사과, 사과 한과, 사과 막걸리, 달기약수 토종닭 백숙",
    visitorTip: "주왕산 단풍을 구경한 뒤 오후에 사과축제장을 방문하면 돼요.",
    mapSearchKeyword: "경북 청송군 청송읍 월막리 용전천 현비암 일원 (청송사과축제장)",
    transit: {
      trainOrSubway:
        "청량리역/서울역에서 중앙선 KTX-이음 탑승 후 [안동역] 하차 (약 2시간 소요) → 안동터미널에서 청송행 시외버스로 환승 (약 50분 소요).",
      expressBus:
        "동서울종합터미널에서 [청송시외버스터미널]행 직통 시외버스 탑승 (약 3시간 10분 소요). 대구 동부정류장이나 안동터미널에서도 청송행 버스가 수시 운행됩니다.",
      localConnection:
        "청송시외버스터미널에서 내려 용전천 건너편 축제장(현비암 앞 둔치)까지는 도보 약 5~7분 거리로 내리자마자 바로 축제장이 보입니다.",
      transitTip:
        "청송군 내 시내버스(농어촌버스)는 전 노선이 '전 국민 무료(요금 0원)'로 운행되는 무료 버스 지역이므로, 청송터미널에서 주왕산 국립공원이나 달기약수탕까지 무료로 버스를 타고 이동할 수 있습니다!",
    },
    itinerary: {
      step1: "오전: 주왕산 용추폭포 주변 단풍길 걷기",
      step2: "오후: 용전천 사과축제장에서 사과 맛보고 황금사과 찾기",
      step3: "저녁: 청송 달기약수탕 거리에서 토종닭 백숙 먹기",
    },
  },
  "suncheon-reeds": {
    admissionFee: "통합권 성인 기준 약 10,000원 (순천만습지 + 순천만국가정원 모두 관람 가능)",
    bestTimeOfDay: "오후 14:00 ~ 일몰 시각(오후 18:00) (노을빛에 물드는 황금 갈대밭이 절정)",
    detailedStory:
      "순천만습지에서 열리는 가을 생태 축제예요. 갈대밭을 걷고 겨울 철새를 볼 수 있어요. 용산 전망대에 오르면 습지가 한눈에 보여요.",
    localFood: "순천만 짱뚱어탕, 꼬막무침, 꼬막전, 꼬막비빔밥",
    visitorTip: "순천만국가정원에서 스카이큐브를 타면 문학관역까지 가요. 거기서 갈대열차를 타거나 걸어가면 순천만습지 입구가 나와요.",
    mapSearchKeyword: "전남 순천시 순천만길 513-25 순천만습지",
    transit: {
      trainOrSubway:
        "용산역 또는 서울역에서 전라선 KTX 탑승 후 [순천역] 하차 (약 2시간 30분 소요).",
      expressBus:
        "서울센트럴시티(호남선) 또는 동서울터미널에서 [순천종합버스터미널]행 고속버스 탑승 (약 3시간 40분 소요). 부산 사상터미널에서는 약 2시간 10분 소요.",
      localConnection:
        "KTX 순천역 및 순천종합버스터미널 바로 앞 정류장에서 [66번] 시내버스를 탑승하면 순천만국가정원을 거쳐 [순천만습지] 입구까지 직통으로 이동합니다 (약 25~30분 소요, 20~30분 간격 운행).",
      transitTip:
        "입장권 1장으로 '순천만국가정원'과 '순천만습지' 두 곳을 모두 입장할 수 있으므로, 낮에는 국가정원을 둘러보고 해 질 녘(오후 4시경)에 순천만습지 갈대밭과 용산 전망대 일몰을 보시는 동선이 가장 이상적입니다.",
    },
    itinerary: {
      step1: "오후 1시: 순천만국가정원 산책 후 스카이큐브 타기",
      step2: "오후 3시 30분: 순천만습지 갈대 데크길 걷고 생태체험선 타기",
      step3: "오후 5시: 용산 전망대에서 낙조를 본 뒤 습지 입구 근처 식당에서 꼬막정식 먹기",
    },
  },
  "seoul-lantern": {
    admissionFee: "무료 관람",
    bestTimeOfDay: "18:00 to 23:00 every day",
    detailedStory:
      "서울 도심 청계천에서 겨울마다 열리는 등불 축제예요. 한지 등불과 LED 조형물을 볼 수 있어요. 2026년 12월부터 2027년 1월까지는 청계광장에서 삼일교까지 이어져요. 무료이고 예약도 필요 없어요.",
    localFood: "광화문 크리스마스 마켓 뱅쇼, 수제 소시지, 종로 광장시장 빈대떡, 꼬마김밥",
    visitorTip: "청계광장 계단으로 내려가 청계천을 따라 동쪽으로 걸으면 돼요. 주말보다 평일 밤 9시 이후가 비교적 한산해요.",
    mapSearchKeyword: "청계광장",
    transit: {
      trainOrSubway:
        "지하철 5호선 [광화문역] 5번·9번 출구 (광화문광장·청계광장 직결) / 지하철 1호선·2호선 [시청역] 4번·5번 출구 도보 3분 / 지하철 1호선 [종각역] 5번 출구 도보 3분.",
      expressBus:
        "서울역(KTX)에서 지하철 1호선으로 1정거장([시청역]) 이동 후 도보 3분.",
      localConnection:
        "From exit 5 of Gwanghwamun Station (Line 5), Cheonggye Plaza is a few minutes on foot. The lanterns follow the stream from there to Samilgyo bridge.",
      transitTip:
        "청계천 아래 산책로는 바람이 차가우므로 장갑과 목도리를 착용하시고, 관람이 끝나는 장통교(종각역/을지로입구역 인근)에서 지하철 1호선이나 2호선을 타시면 편하게 이동할 수 있습니다.",
    },
    itinerary: {
      step1: "오후 5시 30분: 광화문광장 한지 등불과 겨울 마켓 구경하기",
      step2: "오후 7시: 청계광장에서 장통교까지 청계천 등불 따라 걷기",
      step3: "오후 8시 30분: 종로나 광장시장에서 야식 먹기",
    },
  },
  "hwacheon-ice": {
    admissionFee: "Ice fishing is about 25,000 won for adults, and part of it comes back as local vouchers",
    bestTimeOfDay: "오전 9:00 ~ 오후 18:00 (얼음낚시는 오전 시간대 입질이 가장 활발함)",
    detailedStory:
      "매년 1월 강원도 화천천에서 열리는 겨울 축제예요. 얼음낚시와 산천어 맨손잡기에 참여하고, 잡은 산천어를 현장에서 구워 먹거나 회로 맛볼 수 있어요. 산천어는 연어과의 민물고기예요.",
    localFood: "화천 산천어 숯불 소금구이, 산천어 회, 화천 산채더덕구이, 감자전",
    visitorTip: "잡은 산천어는 낚시터 옆 구이터에 가져가면 손질과 구이를 맡길 수 있어요.",
    mapSearchKeyword: "강원특별자치도 화천군 화천읍 산천어길 137 화천천 일원",
    transit: {
      trainOrSubway:
        "Take the ITX-Cheongchun train from Yongsan or Cheongnyangni Station to Namchuncheon Station, one stop before Chuncheon. From Chuncheon Intercity Bus Terminal nearby, take a bus to Hwacheon. During the festival it can be hard to get a seat if you board at Chuncheon Station.",
      expressBus:
        "동서울종합터미널에서 화천공영버스터미널행 시외버스를 타세요. 약 3시간 걸려요. 춘천시외버스터미널에서는 화천행 버스로 약 40분 걸려요.",
      localConnection:
        "화천공영버스터미널에서 화천천 산천어축제장까지는 도보 약 5~7분 거리입니다. 춘천역에서는 [화천행 시외버스] 또는 시내 직통버스가 수시로 운행됩니다.",
      transitTip:
        "Bring your passport. With a foreign passport, ice fishing costs 20,000 won instead of 25,000. In 2027 the separate foreigners' fishing area is for tour groups, so if you travel on your own, use the normal fishing areas.",
    },
    itinerary: {
      step1: "오전: 화천천에서 산천어 얼음낚시와 맨손잡기 체험하기",
      step2: "점심: 직접 잡은 산천어를 구워 먹거나 회로 맛보기",
      step3: "오후: 얼음썰매와 봅슬레이 타고 얼음조각광장 둘러보기",
    },
  },
  "pyeongchang-trout": {
    admissionFee: "Ice fishing is about 25,000 won for adults. Other activities are priced separately",
    bestTimeOfDay: "오전 9:00 ~ 오후 17:00",
    detailedStory:
      "강원도 평창군 진부면 오대천에서 열리는 겨울 축제예요. 얼음 위에서 송어를 낚고 텐트 낚시존과 어린이 실내 낚시터를 이용할 수 있어요. 오대산에서 흘러내리는 차가운 강물에서 자란 평창 송어를 맛볼 수 있어요.",
    localFood: "평창 송어회, 송어 숯불구이, 송어 매운탕, 메밀전병",
    visitorTip: "텐트 낚시는 바람막이와 의자가 마련돼 있으며 온라인으로 사전 예약할 수 있어요.",
    mapSearchKeyword: "강원특별자치도 평창군 진부면 경강로 3562 (평창송어축제장)",
    transit: {
      trainOrSubway:
        "서울역 또는 청량리역에서 강릉선 KTX-이음 탑승 후 [진부(오대산)역] 하차 (서울역 기준 약 1시간 20분 소요).",
      expressBus:
        "동서울종합터미널 또는 서울남부터미널에서 [진부시외버스터미널]행 시외버스 직통 탑승 (약 2시간 소요).",
      localConnection:
        "진부시외버스터미널에서 축제장까지는 도보 약 3~5분 거리로 바로 앞에 위치해 있습니다! KTX [진부(오대산)역]에서는 진부 시내(축제장)행 농어촌버스 또는 택시/셔틀버스로 약 5분이면 도착합니다.",
      transitTip:
        "강릉선 KTX [진부역]에서 축제장까지 5분밖에 걸리지 않아 전국의 겨울 얼음 축제 중 KTX 접근성이 가장 뛰어난 곳입니다.",
    },
    itinerary: {
      step1: "오전: 오대천에서 송어 얼음낚시나 텐트 낚시하기",
      step2: "점심: 먹거리촌에서 송어회와 송어구이 먹기",
      step3: "오후: 눈밭에서 타는 고무보트를 체험한 뒤 월정사 전나무숲길 걷기",
    },
  },
  "cheongyang-ice": {
    admissionFee: "Entry 12,000 won, or 34,000 won with sledding",
    bestTimeOfDay: "오전 9:30 ~ 밤 20:00 (주말 야간 개장 시 조명 켜진 얼음분수 감상 가능)",
    detailedStory:
      "청양군 정산면 천장호 인근에서 열리는 겨울 축제예요. 얼음분수와 얼음성, 눈 조각을 구경하고 봅슬레이와 눈썰매를 탈 수 있어요. 군밤과 군고구마를 구워 먹거나 빙어낚시도 할 수 있어요.",
    localFood: "군밤, 군고구마, 빙어튀김, 청양 구기자 칼국수",
    visitorTip: "얼음분수 앞에서 사진을 찍을 때 원색 목도리나 외투를 입으면 사진에서 잘 보여요.",
    mapSearchKeyword: "충남 청양군 정산면 천장호길 223-35 청양 알프스마을",
    transit: {
      trainOrSubway:
        "용산역 또는 서울역에서 호남선 KTX 탑승 후 [공주역] 하차 (약 1시간 10분 소요) → 공주종합버스터미널 경유 정산(청양) 방면 시외/시내버스 환승.",
      expressBus:
        "서울센트럴시티터미널(호남선) 또는 서울남부터미널에서 [정산버스터미널(청양)] 또는 [청양시외버스터미널]행 버스 탑승 (정산 하차 시 약 1시간 50분 소요).",
      localConnection:
        "정산버스터미널(또는 청양터미널)에서 [천장리(알프스마을)]행 군내버스를 탑승하면 알프스마을 입구까지 약 15분 소요됩니다.",
      transitTip:
        "청양읍내 터미널보다 '정산면(정산정류소)'이 알프스마을과 훨씬 가까우므로 서울남부터미널이나 공주·대전에서 출발할 때 '정산' 경유 버스를 타시는 것이 가장 빠릅니다.",
    },
    itinerary: {
      step1: "오전: 칠갑산 얼음분수와 이글루, 얼음성 둘러보기",
      step2: "오후: 얼음 봅슬레이와 짚트랙 타고 빙어 뜨기 체험하기",
      step3: "저녁: 모닥불 화로에서 군밤과 군고구마 굽기",
    },
  },
  "taebaek-snow": {
    admissionFee: "무료 입장 (태백산 국립공원 및 눈조각 전시장 전부 무료)",
    bestTimeOfDay: "오전 9:00 ~ 오후 17:30",
    detailedStory:
      "태백산 국립공원 당골광장 일원에서 열리는 눈 축제예요. 당골광장의 눈 조각 작품을 보고 태백산 등산로에서 상고대를 볼 수 있어요. 태백시는 평균 해발고도 900m 이상의 고원 도시예요.",
    localFood: "태백 물닭갈비, 태백 한우 연탄구이, 감자옹심이",
    visitorTip: "태백산에 오를 때는 아이젠과 등산 스틱, 방한 장갑, 보온병을 챙기세요. 등산하지 않아도 당골광장 눈 조각과 이글루 카페를 둘러볼 수 있어요.",
    mapSearchKeyword: "강원특별자치도 태백시 소도동 태백산국립공원 당골광장",
    transit: {
      trainOrSubway:
        "청량리역에서 태백선 무궁화호 또는 ITX-마음 열차 탑승 후 [태백역] 직통 하차 (약 3시간 ~ 3시간 30분 소요). 겨울 축제 기간에는 '환상선 눈꽃열차' 임시 관광열차도 운행됩니다.",
      expressBus:
        "동서울종합터미널에서 [태백시외버스터미널]행 시외버스 직통 탑승 (약 3시간 소요, 30~40분 간격 운행).",
      localConnection:
        "태백역과 태백시외버스터미널은 서로 바로 옆에 붙어 있으며, 터미널/역 앞 정류장에서 [당골(태백산국립공원)]행 시내버스(1번, 2번, 7번 등)를 탑승하면 약 15~20분 만에 축제장(당골광장) 입구에 도착합니다.",
      transitTip:
        "기차를 타고 백두대간 협곡의 설경을 감상하며 태백역에 도착한 뒤 시내버스로 15분이면 바로 초대형 눈 조각 광장에 닿을 수 있어 겨울 기차여행 코스로 최고입니다.",
    },
    itinerary: {
      step1: "오전: 당골광장에서 출발해 천제단까지 태백산 상고대 길 걷기",
      step2: "오후: 당골광장 눈 조각 전시와 눈 미끄럼틀, 이글루 카페 둘러보기",
      step3: "저녁: 황지자유시장 인근에서 물닭갈비나 연탄 한우구이 먹기",
    },
  },
};

export default function FestivalDetailView({ festival }: { festival: Festival }) {
  const { language, t: translate } = useTranslation();
  // The guide text marks station names with square brackets; readers should not see them.
  const t = (text: string) => translate(text).replace(/[[\]]/g, "");
  const [copiedAddress, setCopiedAddress] = useState(false);
  const today = koreaToday();
  const dates = useFestivalDates()(festival, today);
  const plan = SCHEDULE[festival.id];
  const isAnnounced = getStatus(plan, today) !== "usual";
  const guide = FESTIVAL_DETAILED_GUIDES[festival.id];

  const relatedFestivals = FESTIVALS
    .filter((f) => f.id !== festival.id && (f.season === festival.season || f.region === festival.region))
    .sort((a, b) => byUpcoming(today)(SCHEDULE[a.id], SCHEDULE[b.id]))
    .slice(0, 3);

  const handleCopyKeyword = async () => {
    try {
      await navigator.clipboard.writeText(guide.mapSearchKeyword);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      // Clipboard blocked: the text stays visible to copy by hand.
    }
  };

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${festival.koreanName || festival.name} ${festival.location}`
  )}`;
  const naverMapsUrl = `https://map.naver.com/p/search/${encodeURIComponent(
    festival.koreanName || festival.name
  )}`;

  const photo = realPhoto(festival.image);
  const hasLongGuide = language === "en" && festival.id === "hwacheon-ice";
  const mapLink = `${buttonClass} flex-1`;

  return (
    <article className="space-y-16 md:space-y-20">
      <header>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <PageLink page="festivals" className={linkClass}>{t("All festivals")}</PageLink>
          <ShareButton title={language === "ko" ? festival.koreanName : t(festival.name)} />
        </div>
        {photo && <PhotoFigure src={photo} alt={t(festival.name)} sizes="(min-width: 1280px) 77rem, 100vw" wide eager className="mt-4" stockNote={t("the picture does not show the actual event.")} />}
        <div className="mt-8">
          <h1 className="max-w-5xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">{language === "ko" ? festival.koreanName : t(festival.name)}</h1>
          {language !== "ko" && <p lang="ko" className="mt-2 text-2xl font-bold md:text-3xl">{festival.koreanName}</p>}
          <p className="mt-8 text-2xl font-bold tracking-tight md:text-3xl">{dates}</p>
          <p className="mt-2 max-w-2xl">
            {isAnnounced ? t("Dates checked on 27 December 2026.") : t("Next dates are not announced yet. This is the usual season.")}{" "}
            {isAnnounced && plan.source && <a href={plan.source} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">{t("Organiser's page")}</a>}
          </p>
        </div>
      </header>

      <div className="!mt-10">
        <Facts rows={[
          [t("Where"), t(festival.location)],
          [t("From Seoul"), t(plan.fromSeoul)],
          [t("입장료 및 이용 요금"), t(guide.admissionFee)],
          [t("추천 방문 시간대"), t(guide.bestTimeOfDay)],
          [t("지역 음식"), t(guide.localFood)],
        ]} />
      </div>

      <Block title={t("대중교통을 이용한 방문 방법")}>
        <Facts rows={[
          [t("Train or subway"), t(guide.transit.trainOrSubway)],
          [t("Bus"), t(guide.transit.expressBus)],
          [t("From the station"), t(guide.transit.localConnection)],
          [t("Good to know"), t(guide.transit.transitTip)],
        ]} />
        <div className="mt-8 grid gap-4 bg-mist p-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center md:p-6">
          <div>
            <p className="text-soft">{t("Paste this into a map app")}</p>
            <p className="mt-1 break-words text-lg font-bold">{guide.mapSearchKeyword}</p>
            <button type="button" onClick={handleCopyKeyword} className={`${linkClass} cursor-pointer`}>
              <span aria-live="polite">{copiedAddress ? t("복사됨") : t("주소 복사")}</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={naverMapsUrl} target="_blank" rel="noopener noreferrer" className={mapLink}>{t("네이버 지도 길찾기")}</a>
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className={mapLink}>Google Maps</a>
          </div>
        </div>
      </Block>

      {hasLongGuide && <HwacheonGuide />}

      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Block title={t("About the festival")}>
          <p className="whitespace-pre-line text-lg leading-relaxed">{t(guide.detailedStory)}</p>
          <ul className="mt-6 list-disc space-y-1 pl-5">
            {festival.features.map((feature) => <li key={feature}>{t(feature)}</li>)}
          </ul>
        </Block>
        {!hasLongGuide && <Block title={t("Plan a day")}>
          <ol className="border-t border-line">
            {[guide.itinerary.step1, guide.itinerary.step2, guide.itinerary.step3].map((step) => (
              <li key={step} className="border-b border-line py-4 leading-relaxed">{t(step)}</li>
            ))}
          </ol>
          <p className="mt-6 bg-mist p-4 leading-relaxed">{t(guide.visitorTip)}</p>
        </Block>}
      </div>

      <Block title={t("You may also like")}><FestivalGallery festivals={relatedFestivals} today={today} /></Block>
    </article>
  );
}
