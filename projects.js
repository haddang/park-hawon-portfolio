/*
 * 포트폴리오 프로젝트 데이터 (단일 소스)
 * ------------------------------------------------------------
 * 작업물을 추가/수정/삭제할 때는 이 파일만 고치면 됩니다.
 * - 워크스페이스 카드와 상세 페이지가 모두 여기서 만들어집니다.
 * - 카드 순서는 period(기간)의 종료 시점 기준 최신순으로 자동 정렬됩니다.
 * - 상세 페이지 주소: index.html#<id>  (예: index.html#prep)
 *
 * 필드 설명
 *   id           주소(#id)와 내부 식별에 쓰는 영문 키
 *   title        상세 페이지 제목
 *   cardTitle    카드에 보이는 제목 / cardSubtitle 카드 부제
 *   category     필터: branding, ui-ux, motion, editorial (여러 개 가능)
 *   thumb        카드 썸네일 이미지 경로 / thumbAlt 대체 텍스트
 *   thumbSmall   카드에 실제로 쓰는 작은 썸네일(가로 900px, work/thumbs/). 없으면 thumb 사용
 *   preview      카드에 마우스를 올리고 좌우로 움직이면 넘겨 보이는 미리보기 이미지들 (선택)
 *                영상(video)이 있는 작업은 자동으로 영상이 미리보기로 재생됩니다
 *   indicator    상세 페이지 상단 라벨
 *   period       'YYYY.MM - YYYY.MM' 또는 'YYYY.MM'
 *   tools        Ai, Ps, Id, Ae, Pr, Figma, Vs
 *   media        상세 페이지 이미지/영상 (첫 번째가 대표 이미지)
 *     { type: 'image', src: '...' }
 *     { type: 'video', src: '...', poster: '...' }  (poster: 재생 전 보여줄 이미지, 선택)
 *     { type: 'sequence', pattern: 'work/x/page_{n}.jpg', from: 1, to: 38, pad: 2 }
 *        → page_01.jpg ~ page_38.jpg 를 순서대로 넣어줍니다.
 */
window.PROJECTS = 
[
  {
    "id": "bongwoo",
    "title": "Bongwoo Matjip",
    "cardTitle": "Bongwoo Matjip",
    "cardSubtitle": "BRAND REDESIGN",
    "category": [
      "branding"
    ],
    "thumb": "work/bongwoo matjip/bongwoo_storefront.jpg",
    "thumbSmall": "work/thumbs/bongwoo.jpg",
    "preview": ["work/thumbs/bongwoo_1.jpg"],
    "thumbAlt": "Bongwoo Matjip Rebranding",
    "indicator": "BRANDING",
    "client": "Bongwoo Matjip (Restaurant Rebranding)",
    "role": "Brand Redesign / Logo & Application",
    "period": "2026.11 - 2026.12",
    "tools": [
      "Ai",
      "Ps"
    ],
    "heading": "Redesigning a neighborhood BBQ restaurant with a chef-pig mascot.",
    "overview": "생삼겹살과 흑돼지오겹살을 판매하는 고깃집 봉우맛집의 브랜드 리디자인 프로젝트입니다. 붓글씨 형태의 기존 로고를 셰프 모자를 쓰고 고기를 굽는 돼지 캐릭터와 라운드 레터링을 결합한 친근한 메인 로고로 새롭게 디자인했습니다. 크림(#FDF5EA), 레드(#A72424), 브라운(#562413)의 컬러 팔레트와 체크 패턴을 바탕으로 간판, 메뉴판, 식기, 앞치마, 포장 용기까지 매장 전반에 적용했습니다.",
    "media": [
      {
        "type": "image",
        "src": "work/bongwoo matjip/bongwoo_storefront.jpg"
      },
      {
        "type": "image",
        "src": "work/bongwoo matjip/bongwoo_01.jpg"
      }
    ]
  },
  {
    "id": "navermap",
    "title": "Naver Map — From a Dot to a Line",
    "cardTitle": "Naver Map — From a Dot to a Line",
    "cardSubtitle": "APP PROMOTION MOTION GRAPHICS",
    "category": [
      "motion"
    ],
    "thumb": "work/navermap/navermap_page_01.jpg",
    "thumbSmall": "work/thumbs/navermap.jpg",
    "thumbAlt": "Naver Map Promotion Film",
    "indicator": "MOTION",
    "client": "Moving Text Design · App Promotion",
    "role": "Planning / Motion Graphics",
    "period": "2026.10 - 2026.12",
    "tools": [
      "Ae",
      "Ai",
      "Ps"
    ],
    "heading": "Connecting the dots of a day into one line.",
    "overview": "네이버 지도 앱을 위한 프로모션 모션그래픽 '점에서 선으로'입니다. 네이버 지도는 길을 알려주는 것을 넘어 어디로 갈지 고르고 언제 나설지 정하는 하루의 과정까지 함께하지만, 장소(점)를 잇는 하루(선)를 계획하는 경험은 여전히 지도 밖에서 이루어진다는 점에 주목했습니다. 시장·경쟁사 조사와 사용자 인터뷰를 바탕으로 기획하고, 탐색부터 리뷰·예약·이동까지 한 앱 안에서 이어지는 하루의 흐름을 모션그래픽 영상으로 풀어냈습니다.",
    "media": [
      {
        "type": "video",
        "src": "work/navermap/navermap_video.mp4",
        "poster": "work/navermap/navermap_page_01.jpg"
      },
      {
        "type": "sequence",
        "pattern": "work/navermap/navermap_page_{n}.jpg",
        "from": 1,
        "to": 18,
        "pad": 2
      }
    ]
  },
  {
    "id": "paju-soybean",
    "title": "Paju Jangdan Soybean",
    "cardTitle": "Paju Jangdan Soybean",
    "cardSubtitle": "REGIONAL BRAND IDENTITY",
    "category": [
      "branding"
    ],
    "thumb": "work/paju soybean/paju_guide_34.jpg",
    "thumbSmall": "work/thumbs/paju-soybean.jpg",
    "preview": ["work/thumbs/paju-soybean_1.jpg", "work/thumbs/paju-soybean_2.jpg", "work/thumbs/paju-soybean_3.jpg", "work/thumbs/paju-soybean_4.jpg"],
    "thumbAlt": "Paju Jangdan Soybean Branding",
    "indicator": "BRANDING",
    "client": "Brand Design 2 · Regional Brand",
    "role": "Brand Identity / Guidebook / Application",
    "period": "2026.09 - 2026.12",
    "tools": [
      "Ai",
      "Ps",
      "Id"
    ],
    "heading": "Rhythm of the Field — a premium local brand for Paju Jangdan Soybean.",
    "overview": "임금님께 진상되던 장단삼백의 하나이자 1913년 우리나라 최초의 콩 장려품종 '장단백목'이 탄생한 파주 장단콩의 지역 브랜드 프로젝트입니다. 지명이자 우리 음악의 리듬을 뜻하는 '장단', 장단콩이 자라는 '임진강', 그리고 '프리미엄 로컬'을 키워드로 세 박자 레터링과 콩알 리듬, 물결·이랑 패턴, 친근한 농부 캐릭터를 개발했습니다. 브랜드 가이드북과 도큐멘테이션 북을 통해 로고 시스템부터 패키지, 축제 사인물, 굿즈, 앱 화면까지 확장했습니다.",
    "media": [
      {
        "type": "sequence",
        "pattern": "work/paju soybean/paju_guide_{n}.jpg",
        "from": 1,
        "to": 37,
        "pad": 2
      },
      {
        "type": "sequence",
        "pattern": "work/paju soybean/paju_doc_{n}.jpg",
        "from": 1,
        "to": 16,
        "pad": 2
      }
    ]
  },
  {
    "id": "prep",
    "title": "Prep",
    "cardTitle": "Prep",
    "cardSubtitle": "BRANDING / UX·UI APP DESIGN",
    "category": [
      "branding",
      "ui-ux"
    ],
    "thumb": "work/prep/prep_page_01.jpg",
    "thumbSmall": "work/thumbs/prep.jpg",
    "preview": ["work/thumbs/prep_1.jpg", "work/thumbs/prep_2.jpg", "work/thumbs/prep_3.jpg", "work/thumbs/prep_4.jpg"],
    "thumbAlt": "Prep App Design",
    "indicator": "BRANDING / UI/UX",
    "client": "Interactive Media Design 2",
    "role": "Branding / UX/UI App Design",
    "period": "2026.09 - 2026.10",
    "tools": [
      "Figma",
      "Ai",
      "Ps"
    ],
    "heading": "Turning scattered job-prep goals into measurable focus.",
    "overview": "Prep은 타이머와 카메라가 결합된 디바이스를 통해 사용자의 집중 시간을 자동으로 기록하고, 공부 · 자격증 · 포트폴리오 · 취업 준비 등 개인의 목표와 연결하여 관리할 수 있는 서비스입니다. 여러 목표를 동시에 준비하지만 관리 방식은 분산되어 있고, 타이머를 직접 조작하는 번거로움과 화상 스터디의 카메라 부담을 느낀다는 설문 결과를 바탕으로, 집중의 시작과 기록을 자연스럽게 돕는 브랜드와 앱 경험을 설계했습니다.",
    "media": [
      {
        "type": "sequence",
        "pattern": "work/prep/prep_page_{n}.jpg",
        "from": 1,
        "to": 38,
        "pad": 2
      }
    ]
  },
  {
    "id": "gill-sans",
    "title": "Gill Sans",
    "cardTitle": "Gill Sans",
    "cardSubtitle": "MOTION GRAPHICS / TYPEFACE VIDEO",
    "category": [
      "motion"
    ],
    "thumb": "work/gill sans/thumbnail.jpg",
    "thumbSmall": "work/thumbs/gill-sans.jpg",
    "thumbAlt": "Gill Sans Typeface Video",
    "indicator": "MOTION",
    "client": "Typeface Video Team Project (4 members)",
    "role": "Motion Graphics / Video Production",
    "period": "2026.09 - 2026.10",
    "tools": [
      "Ae",
      "Ai",
      "Ps"
    ],
    "heading": "An imagined interview with Eric Gill, the maker of Gill Sans.",
    "overview": "1928년에 처음 등장한 서체 Gill Sans를 소개하는 영상으로, 4인 팀 프로젝트로 제작했습니다. 서체를 디자인한 에릭 길(Eric Gill)을 직접 인터뷰하는 형식으로 구성하여, Futura · Erbar · Kabel 등 1920년대 유럽의 기하학적 산세리프 흐름 속에서 Gill Sans가 탄생한 배경과 특징, 그리고 표절 논란까지 신문 콜라주 스타일의 모션 그래픽으로 풀어냈습니다.",
    "media": [
      {
        "type": "video",
        "src": "work/gill sans/gill_sans_video.mp4",
        "poster": "work/gill sans/thumbnail.jpg"
      },
      {
        "type": "image",
        "src": "work/gill sans/thumbnail.jpg"
      },
      {
        "type": "sequence",
        "pattern": "work/gill sans/screenshot_{n}.jpg",
        "from": 1,
        "to": 5,
        "pad": 2
      }
    ]
  },
  {
    "id": "sixth-stars",
    "title": "Sixth Star: The Legacy of T1",
    "cardTitle": "Sixth Star: The Legacy of T1",
    "cardSubtitle": "EDITORIAL DESIGN",
    "category": [
      "editorial"
    ],
    "thumb": "work/sixth stars-the lagacy of t1/mockup_01.jpg",
    "thumbSmall": "work/thumbs/sixth-stars.jpg",
    "preview": ["work/thumbs/sixth-stars_1.jpg", "work/thumbs/sixth-stars_2.jpg", "work/thumbs/sixth-stars_3.jpg", "work/thumbs/sixth-stars_4.jpg"],
    "thumbAlt": "Sixth Star: The Legacy of T1",
    "indicator": "EDITORIAL",
    "client": "EMG Esports Magazine / Personal Project",
    "role": "Editorial Design / Art Direction",
    "period": "2026.04 - 2026.06",
    "tools": [
      "Id",
      "Ai",
      "Ps"
    ],
    "heading": "Documenting the eternal journey to the sixth star through typography and layout.",
    "overview": "『Sixth Stars: The Legacy of T1』은 리그 오브 레전드 e스포츠 역사상 유일무이한 6회 월드 챔피언십 우승과 3연속 쓰리핏(Three-peat)이라는 대기록을 달성한 T1의 위대한 여정을 기록한 편집 아카이브 매거진입니다. 과거의 영광과 암흑기의 시련, 2022년 부활의 서막부터 2025년 결승전까지의 드라마틱한 서사를 강렬한 타이포그래피와 그리드 시스템, 티켓 및 굿즈 목업을 결합한 총 24페이지 분량의 편집 출판물로 기획·디자인했습니다.",
    "media": [
      {
        "type": "image",
        "src": "work/sixth stars-the lagacy of t1/mockup_01.jpg"
      },
      {
        "type": "image",
        "src": "work/sixth stars-the lagacy of t1/mockup_02.jpg"
      },
      {
        "type": "sequence",
        "pattern": "work/sixth stars-the lagacy of t1/sixth_stars_page_{n}.jpg",
        "from": 1,
        "to": 13,
        "pad": 2
      }
    ]
  },
  {
    "id": "binjari",
    "title": "BINJARI PROJECT",
    "cardTitle": "BINJARI PROJECT",
    "cardSubtitle": "UX/UI APP & WEB DESIGN",
    "category": [
      "branding",
      "ui-ux"
    ],
    "thumb": "work/binjari/01.jpg",
    "thumbSmall": "work/thumbs/binjari.jpg",
    "thumbAlt": "Binjari Branding",
    "indicator": "UI/UX",
    "client": "Semester Final Branding Project",
    "role": "UX/UI App & Web Design",
    "period": "2026.03 - 2026.06",
    "tools": [
      "Figma",
      "Ai",
      "Ps",
      "Ae",
      "Vs"
    ],
    "heading": "Coordinating brand principles and motion showcase.",
    "overview": "빈자리는 카공족이 지도 기반으로 카페를 탐색하고, 실시간으로 빈자리를 확인하여 예약까지 할 수 있는 서비스입니다. 사용자용 앱 디자인뿐만 아니라 점주들이 매장을 수월하게 관리할 수 있도록 사장님용 포스기(POS) 웹 화면까지 함께 설계했습니다.",
    "media": [
      {
        "type": "image",
        "src": "work/binjari/01.jpg"
      },
      {
        "type": "video",
        "src": "work/binjari/binjari_video.mp4"
      },
      {
        "type": "sequence",
        "pattern": "work/binjari/planning_page_{n}.jpg",
        "from": 2,
        "to": 64,
        "pad": 2
      }
    ]
  },
  {
    "id": "chae-byeong-rok",
    "title": "Chae Byeong Rok Archive",
    "cardTitle": "Chae Byeong Rok Archive",
    "cardSubtitle": "EDITORIAL DESIGN",
    "category": [
      "editorial"
    ],
    "thumb": "work/chae byeong rok designer achicve/chae_byeong_rok_page_01.jpg",
    "thumbSmall": "work/thumbs/chae-byeong-rok.jpg",
    "preview": ["work/thumbs/chae-byeong-rok_1.jpg", "work/thumbs/chae-byeong-rok_2.jpg", "work/thumbs/chae-byeong-rok_3.jpg", "work/thumbs/chae-byeong-rok_4.jpg"],
    "thumbAlt": "Chae Byeong Rok Archive",
    "indicator": "EDITORIAL",
    "client": "Korean Graphic Designers Exhibition",
    "role": "Editorial Design / Exhibition Leaflet",
    "period": "2026.03",
    "tools": [
      "Id",
      "Ai",
      "Ps"
    ],
    "heading": "Exploring accumulation, layering, and traditional visual codes.",
    "overview": "한국의 그래픽 디자이너 6인 기획전의 일환으로 제작된 채병록(CBR Graphic) 디자이너 아카이브 16면 리플릿 프로젝트입니다. 작은 시각 요소들이 축적되고 중첩되며 깊이를 만들어내는 채병록 특유의 그래픽 방법론(Accumulation, Layering, Korean Graphic, Beyond Poster, Graphic Process)을 구조화된 그리드와 대담한 타이포그래피로 재해석하여 관람객에게 디자이너의 철학을 전달할 수 있도록 기획·디자인했습니다.",
    "media": [
      {
        "type": "sequence",
        "pattern": "work/chae byeong rok designer achicve/chae_byeong_rok_page_{n}.jpg",
        "from": 1,
        "to": 9,
        "pad": 2
      }
    ]
  },
  {
    "id": "neville-brody",
    "title": "Neville Brody Archive",
    "cardTitle": "Neville Brody Archive",
    "cardSubtitle": "EDITORIAL DESIGN",
    "category": [
      "editorial"
    ],
    "thumb": "work/artderector archive-neville brody/1.jpg",
    "thumbSmall": "work/thumbs/neville-brody.jpg",
    "preview": ["work/thumbs/neville-brody_1.jpg", "work/thumbs/neville-brody_2.jpg", "work/thumbs/neville-brody_3.jpg"],
    "thumbAlt": "Neville Brody Archive",
    "indicator": "EDITORIAL",
    "client": "Art Direction Case Study",
    "role": "Editorial Design / Art Direction",
    "period": "2025.09 - 2025.11",
    "tools": [
      "Ai",
      "Ps",
      "Id"
    ],
    "heading": "Deconstructing type weights and editorial rules.",
    "overview": "네빌 브로디(Neville Brody)의 독창적인 디자인 철학, 예술 사조, 그리고 특유의 방법론을 심도 있게 분석하여 시각화하고 정리한 편집물 아카이브 프로젝트입니다. 사양은 170mm x 240mm 규격의 무선 제본 형태로 디자인 및 제안했습니다.",
    "media": [
      {
        "type": "image",
        "src": "work/artderector archive-neville brody/1.jpg"
      },
      {
        "type": "image",
        "src": "work/artderector archive-neville brody/mockup_02.jpg"
      },
      {
        "type": "image",
        "src": "work/artderector archive-neville brody/mockup_05.jpg"
      },
      {
        "type": "image",
        "src": "work/artderector archive-neville brody/4.jpg"
      }
    ]
  },
  {
    "id": "routenote",
    "title": "RouteNote",
    "cardTitle": "RouteNote",
    "cardSubtitle": "MOBILE APP UI/UX",
    "category": [
      "ui-ux"
    ],
    "thumb": "work/routenote/1.jpg",
    "thumbSmall": "work/thumbs/routenote.jpg",
    "preview": ["work/thumbs/routenote_1.jpg", "work/thumbs/routenote_2.jpg", "work/thumbs/routenote_3.jpg", "work/thumbs/routenote_4.jpg"],
    "thumbAlt": "RouteNote Design",
    "indicator": "UI/UX",
    "client": "RouteNote Study",
    "role": "UX/UI Design",
    "period": "2025.03 - 2025.10",
    "tools": [
      "Figma",
      "Ai",
      "Ps"
    ],
    "heading": "Synthesizing dynamic color theory with geometric lines.",
    "overview": "RouteNote는 여행을 더 효율적으로 계획하고 더 깊이 기록할 수 있도록 설계한 AI 기반 맞춤형 여행 플래너 앱입니다. 사용자의 취향과 여행 패턴을 분석하여 일정과 동선을 자동 최적화하고, 상황에 따라 실시간 추천을 제공합니다. 여행 중 발견과 감정을 자연스럽게 기록하며, 개인화된 여행 경험을 완성하는 서비스입니다.",
    "media": [
      {
        "type": "sequence",
        "pattern": "work/routenote/{n}.jpg",
        "from": 1,
        "to": 3,
        "pad": 1
      },
      {
        "type": "image",
        "src": "work/routenote/4.gif"
      },
      {
        "type": "image",
        "src": "work/routenote/5.jpg"
      }
    ]
  },
  {
    "id": "cafe-clover",
    "title": "Cafe Clover Brand",
    "cardTitle": "Cafe Clover Branding",
    "cardSubtitle": "BRAND DESIGN",
    "category": [
      "branding"
    ],
    "thumb": "work/cafe clover/1.jpg",
    "thumbSmall": "work/thumbs/cafe-clover.jpg",
    "thumbAlt": "Cafe Clover Brand",
    "indicator": "BRANDING",
    "client": "Client Commission",
    "role": "Brand Identity & Graphic Design",
    "period": "2025.07 - 2025.08",
    "tools": [
      "Ai",
      "Ps"
    ],
    "heading": "Translating green leaf vectors into cafe layouts.",
    "overview": "Cafe Clover는 일상 속에서 ‘행복(세잎)’과 ‘행운(네잎)’을 함께 느낄 수 있는 공간을 지향하는 감성 카페 브랜드입니다. 클로버가 가진 긍정적 상징을 바탕으로, 둥근 형태의 클로버 쉐입을 활용해 브랜딩했습니다. 부드러운 곡선과 안정적인 볼륨감을 통해 따뜻하고 친근한 분위기를 표현했으며, 누구나 기억하기 쉬운 미니멀 아이덴티티로 완성했습니다.",
    "media": [
      {
        "type": "image",
        "src": "work/cafe clover/1.jpg"
      }
    ]
  },
  {
    "id": "star-academy",
    "title": "Star.1 Academy",
    "cardTitle": "Star.1 Academy",
    "cardSubtitle": "IDENTITY & BRAND SYSTEM",
    "category": [
      "branding"
    ],
    "thumb": "work/star.1 academy/Mockup.jpg",
    "thumbSmall": "work/thumbs/star-academy.jpg",
    "preview": ["work/thumbs/star-academy_1.jpg"],
    "thumbAlt": "Star.1 Academy",
    "indicator": "BRANDING",
    "client": "Star.1 Academy",
    "role": "Brand Design / Print Mockup",
    "period": "2024.11 - 2024.12",
    "tools": [
      "Ai",
      "Ps"
    ],
    "heading": "Branding institutions through sleek device mockups.",
    "overview": "STAR.1 Academy는 연기자를 꿈꾸는 학생들이 '스타'로 성장할 수 있도록 이끄는 연기학원입니다. 의뢰자의 요구사항은 모던하고 심플한 디자인, 스타의 상징성 반영, 짙은 녹색의 차분한 분위기, 그리고 STAR와 숫자 1의 명확한 구분이었습니다. 이 조건을 기반으로 학원의 전문성과 비전을 담은 로고 디자인을 진행했습니다.",
    "media": [
      {
        "type": "image",
        "src": "work/star.1 academy/Mockup.jpg"
      },
      {
        "type": "image",
        "src": "work/star.1 academy/laptop.jpg"
      }
    ]
  }
]
;
