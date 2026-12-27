/* 업종 프리셋 5종 (company.schema.json 형식 + process/labels 확장).
   사진은 window.IMAGE_PACKS(업종별 기본 이미지 팩)에서 자동 매칭됩니다. */
window.PRESETS = [
 {
  "id": "dazi",
  "label": "다지건설 · 건설 B2B",
  "hint": "동탄·오산 토목·배관·공용부 보수",
  "suggest": 5,
  "profile": {
   "company_id": "dazi-construction",
   "meta": {
    "name": "다지건설",
    "brand_short": "dazi",
    "ceo": "윤주성",
    "business_number": "164-20-02085",
    "show_business_number": true,
    "founded_date": "2025-07-25",
    "primary_category": "construction",
    "business_type": [
     "배관공사",
     "조경공사",
     "집 수리",
     "건물 및 구축물 해체공사업",
     "상하수도설비공사",
     "건물설비 설치 공사업",
     "건설기계 도급 및 대여"
    ]
   },
   "brand": {
    "headline": "좁은 현장도, 아파트 공용부 보수도 한 번에.",
    "subheadline": "동탄·오산·용인 토목·배관·굴착·조경 전문. 미니굴삭기 투입부터 마무리 정리까지 직접 책임집니다.",
    "summary": "다지건설은 아파트 공용부 보수, 배수·오수관 작업, 보강토·옹벽 정비, 조경·가지치기, 미니굴삭기 굴착까지 수도권 현장을 직접 뛰는 실무 중심 건설업체입니다.",
    "tone": "trustworthy_field",
    "cta_primary": {
     "label": "전화 견적 문의",
     "action_type": "tel",
     "value": "1668-4884"
    },
    "forbidden_words": [
     "최저가 보장",
     "100% 무하자 평생 보증",
     "무료 시공",
     "1688-4884"
    ]
   },
   "contact": {
    "phone_main": "1668-4884",
    "email": "dazi@dazi.kr",
    "address_display": "경기도 화성시 동탄구 동탄대로2길 124-9, 302호(장지동)",
    "business_hours": "평일 08:00 ~ 18:00 (긴급 배수·굴착 상담 별도)"
   },
   "regions": [
    "동탄1",
    "동탄2",
    "오산",
    "용인",
    "화성",
    "수도권 전지역"
   ],
   "services": [
    {
     "id": "mini-excavator",
     "title": "미니굴삭기·굴착 작업",
     "short_desc": "협소한 골목·단지 내 진입 가능한 소형 장비로 터파기, 정리, 폐기물 상차까지 깔끔하게 처리합니다.",
     "bullets": [
      "소형·가정용 현장 진입 가능",
      "지하 매설물 사전 확인",
      "작업 후 주변 정리 포함"
     ],
     "highlight": true
    },
    {
     "id": "apt-maintenance",
     "title": "아파트 공용부 보수",
     "short_desc": "관리사무소가 자주 부르는 배수로 정비, 보강토 균열, 보도블록 침하, 휀스 보수를 원스톱으로 대응합니다.",
     "bullets": [
      "세금계산서·견적서 정식 발행",
      "사진 기반 사전 견적 안내",
      "민원 최소화 시간대 협의"
     ],
     "highlight": true
    },
    {
     "id": "plumbing-drainage",
     "title": "배관·오수관·상하수도",
     "short_desc": "배수 불량, 우수·오수관 교체, 맨홀 보수 등 보이지 않는 기반 설비를 꼼꼼히 시공합니다.",
     "bullets": [
      "구배(경사) 정밀 점검",
      "누수·막힘 원인 진단",
      "굴착부터 복구까지 일괄 진행"
     ],
     "highlight": false
    },
    {
     "id": "landscaping-wall",
     "title": "조경·보강토·해체 정리",
     "short_desc": "옹벽·보강토 시공, 단지 내 가지치기, 소규모 구조물 철거와 정리를 한 번에 맡길 수 있습니다.",
     "bullets": [
      "보강토·석축 신규/보수",
      "조경수 전지·정리",
      "철거 잔재 반출 연계"
     ],
     "highlight": false
    }
   ],
   "trust_points": [
    {
     "label": "주요 작업 지역",
     "value": "동탄 · 오산 · 용인"
    },
    {
     "label": "네이버 메인 블로그",
     "value": "이웃 3,246명 · 누적 7.5만"
    },
    {
     "label": "아파트 제안 배포",
     "value": "70곳 대상 캠페인 완료"
    },
    {
     "label": "공식 견적 문의",
     "value": "1668-4884"
    }
   ],
   "faq": [
    {
     "q": "사진만 보내도 대략적인 견적을 알 수 있나요?",
     "a": "네. 현장 사진 2~3장과 지역을 알려 주시면 투입 장비와 예상 작업 범위를 먼저 안내해 드리고, 정확한 금액은 현장 확인 후 확정합니다."
    },
    {
     "q": "좁은 주택 마당이나 아파트 단지 안에도 장비가 들어가나요?",
     "a": "진입 폭과 높이를 먼저 확인해 미니굴삭기 투입 가능 여부를 판단하고, 필요하면 인력 작업과 병행해 안전하게 진행합니다."
    },
    {
     "q": "세금계산서 발행과 관리사무소 제출 서류가 되나요?",
     "a": "가능합니다. 일반과세자 정식 사업자로 견적서·세금계산서·시공 전후 사진 자료를 깔끔하게 맞춰 드립니다."
    }
   ],
   "process": [
    "문의 | 전화나 현장 사진으로 상담",
    "현장 확인 | 방문 또는 사진으로 상태 확인 후 견적 안내",
    "시공 | 일정 협의 후 직접 시공",
    "정리·보고 | 주변 정리 후 작업 사진 전달"
   ],
   "labels": {
    "services": "시공 분야",
    "works": "시공 사례",
    "process": "진행 순서",
    "about": "회사 소개"
   },
   "channels": {
    "website_domain": "https://www.dazi.kr",
    "naver_blog": "https://m.blog.naver.com/hisambong204",
    "google_blogger": "https://hisambong204.blogspot.com",
    "kakao_channel": "http://pf.kakao.com/_QhWeX",
    "aptville_or_directory": "https://www.aptville.com/companyitems/edUoQB42prS"
   },
   "theme_preference": {
    "selected_template": "solid-build",
    "accent_color": "#24559a"
   }
  },
  "pack": "construction"
 },
 {
  "id": "cafe",
  "label": "모퉁이 로스터리 · 카페",
  "hint": "연남동 로스터리 · 원두·클래스·창업",
  "suggest": 6,
  "profile": {
   "company_id": "corner-roastery",
   "meta": {
    "name": "모퉁이 로스터리",
    "brand_short": "corner",
    "ceo": "한도윤",
    "business_number": "512-34-56789",
    "show_business_number": true,
    "founded_date": "2019-04-02",
    "primary_category": "other",
    "business_type": [
     "커피 로스팅",
     "카페 운영",
     "바리스타 교육",
     "원두 도매"
    ]
   },
   "brand": {
    "headline": "매일 아침, 가장 신선한 한 잔.",
    "subheadline": "서울 연남동 작은 로스터리. 직접 볶은 싱글 오리진 원두와 카페 운영, 홈카페 클래스를 함께합니다.",
    "summary": "모퉁이 로스터리는 연남동 골목 안 12평 카페입니다. 주 2회 직접 로스팅한 원두로 에스프레소와 핸드드립을 내리고, 카페 창업을 준비하는 분들께 원두 도매와 장비·메뉴 컨설팅을 함께 합니다.",
    "tone": "friendly_local",
    "cta_primary": {
     "label": "예약·주문 문의",
     "action_type": "tel",
     "value": "02-322-4871"
    }
   },
   "contact": {
    "phone_main": "02-322-4871",
    "email": "hello@cornerroastery.kr",
    "address_display": "서울특별시 마포구 동교로 248-3, 1층",
    "business_hours": "매일 09:00 ~ 21:00 (월요일 휴무)"
   },
   "regions": [
    "연남동",
    "홍대",
    "망원동",
    "서울 서북권",
    "전국 택배"
   ],
   "services": [
    {
     "id": "beans",
     "title": "스페셜티 원두 로스팅",
     "short_desc": "주 2회 소량 로스팅. 싱글 오리진 8종과 계절 블렌드 2종을 가장 신선한 상태로 보내드립니다.",
     "bullets": [
      "산지별 싱글 오리진 8종",
      "로스팅 후 7일 이내 발송",
      "정기 구독·그라인드 선택"
     ],
     "highlight": true
    },
    {
     "id": "cafe",
     "title": "카페 운영·테이크아웃",
     "short_desc": "계절 음료와 직접 구운 디저트를 매일 아침 매장에서 만듭니다.",
     "bullets": [
      "시그니처 플랫 화이트",
      "계절 시그니처 음료",
      "수제 스콘·케이크"
     ],
     "highlight": false
    },
    {
     "id": "class",
     "title": "홈카페 원데이 클래스",
     "short_desc": "2시간 동안 핸드드립과 에스프레소의 기본을 직접 내려 보는 소규모 클래스입니다.",
     "bullets": [
      "최대 4인 소규모",
      "원두 200g 증정",
      "매주 토요일 오전"
     ],
     "highlight": false
    },
    {
     "id": "consulting",
     "title": "카페 창업·원두 도매",
     "short_desc": "원두 공급부터 장비 견적, 계절 메뉴 구성까지 동네 카페 창업을 함께 준비합니다.",
     "bullets": [
      "원두 도매 단가 안내",
      "장비·메뉴 컨설팅",
      "오픈 후 3개월 사후 지원"
     ],
     "highlight": false
    }
   ],
   "trust_points": [
    {
     "label": "연남동에서",
     "value": "2019년 오픈"
    },
    {
     "label": "직접 로스팅",
     "value": "매주 2회"
    },
    {
     "label": "싱글 오리진",
     "value": "8종"
    },
    {
     "label": "네이버 예약 리뷰",
     "value": "4.9 / 5.0"
    }
   ],
   "faq": [
    {
     "q": "원두 정기 구독도 되나요?",
     "a": "네. 매주·격주 원하는 주기와 그라인드 여부를 골라 받아 보실 수 있습니다. 구독 첫 달은 배송비를 포함해 안내해 드립니다."
    },
    {
     "q": "홈카페 클래스는 어떻게 신청하나요?",
     "a": "매주 토요일 오전 10시, 최대 4인으로 진행합니다. 전화나 카카오톡 채널로 이름과 인원을 남겨 주시면 자리를 확정해 드립니다."
    },
    {
     "q": "카페 창업 상담은 어떻게 시작하나요?",
     "a": "매장 전화나 카카오톡 채널로 '창업 상담'이라고 남겨 주세요. 2영업일 안에 연락드려 상권·평수·예산을 먼저 정리해 드립니다."
    }
   ],
   "process": [
    "원두 고르기 | 싱글 오리진 8종 또는 하우스 블렌드를 온라인·매장에서 선택",
    "로스팅 | 주문 확인 후 48시간 안에 소량으로 직접 로스팅",
    "발송·픽업 | 전국 택배 또는 매장 픽업 (로스팅 7일 이내)"
   ],
   "labels": {
    "services": "메뉴",
    "works": "매장과 원두",
    "process": "원두 주문 과정",
    "about": "매장 소개"
   },
   "channels": {
    "website_domain": "https://cornerroastery.kr",
    "instagram": "https://instagram.com/corner.roastery",
    "naver_blog": "https://blog.naver.com/cornerroastery",
    "kakao_channel": "http://pf.kakao.com/_corner"
   },
   "theme_preference": {
    "selected_template": "clean-corporate",
    "accent_color": "#a5582b"
   }
  },
  "pack": "cafe"
 },
 {
  "id": "saas",
  "label": "플로우킷 · B2B SaaS",
  "hint": "노코드 업무 자동화 SaaS",
  "suggest": 1,
  "profile": {
   "company_id": "flowkit",
   "meta": {
    "name": "플로우킷",
    "brand_short": "flowkit",
    "ceo": "김서준",
    "business_number": "261-81-04412",
    "show_business_number": true,
    "founded_date": "2022-09-01",
    "primary_category": "other",
    "business_type": [
     "업무 자동화 SaaS",
     "노코드 워크플로",
     "디지털 제품"
    ]
   },
   "brand": {
    "headline": "반복 업무는 자동으로, 팀은 본업에 집중하세요.",
    "subheadline": "코드 없이 만드는 업무 자동화 워크플로. 주문·정산·보고서를 5분 만에 연결하세요.",
    "summary": "플로우킷은 중소 팀을 위한 노코드 업무 자동화 SaaS입니다. 이메일·스프레드시트·쇼핑몰·회계 도구를 한 화면에서 연결해, 반복되는 주문 처리와 정산, 주간 보고서를 자동으로 실행합니다.",
    "tone": "expert_corporate",
    "cta_primary": {
     "label": "무료 데모 신청",
     "action_type": "link",
     "value": "https://flowkit.kr/demo"
    }
   },
   "contact": {
    "phone_main": "1600-4820",
    "email": "sales@flowkit.kr",
    "address_display": "서울특별시 강남구 테헤란로 327, 12층",
    "business_hours": "평일 09:00 ~ 18:00 (온라인 문의 24시간)"
   },
   "regions": [
    "전국",
    "원격 온보딩",
    "도쿄·싱가포르"
   ],
   "services": [
    {
     "id": "builder",
     "title": "노코드 워크플로 빌더",
     "short_desc": "드래그만으로 조건·분기·승인 흐름을 설계하고, 120개 이상의 앱과 연결합니다.",
     "bullets": [
      "120개 이상 앱 연동",
      "조건·분기·승인 단계",
      "업종별 템플릿 60종"
     ],
     "highlight": true
    },
    {
     "id": "docs",
     "title": "문서·보고서 자동화",
     "short_desc": "주문서·세금계산서·주간 보고서를 데이터가 들어오는 즉시 자동으로 생성합니다.",
     "bullets": [
      "PDF·스프레드시트 자동 생성",
      "예약 발송·슬랙 알림",
      "버전·승인 이력 관리"
     ],
     "highlight": false
    },
    {
     "id": "dash",
     "title": "실시간 대시보드",
     "short_desc": "자동화가 몇 번 돌았는지, 어디서 멈췄는지 한 화면에서 확인하고 바로 재실행합니다.",
     "bullets": [
      "실행 현황·오류 알림",
      "팀별 사용량 리포트",
      "30일 실행 로그"
     ],
     "highlight": false
    },
    {
     "id": "api",
     "title": "API·개발자 도구",
     "short_desc": "REST API와 Webhook으로 사내 시스템과 자유롭게 연결할 수 있습니다.",
     "bullets": [
      "REST API·Webhook",
      "감사 로그·권한 관리",
      "SSO·IP 제한"
     ],
     "highlight": false
    }
   ],
   "trust_points": [
    {
     "label": "도입 기업",
     "value": "320+ 팀"
    },
    {
     "label": "월 자동 실행",
     "value": "1,200만 건"
    },
    {
     "label": "평균 구축 기간",
     "value": "2주"
    },
    {
     "label": "서비스 가동률",
     "value": "99.95%"
    }
   ],
   "faq": [
    {
     "q": "개발자가 없어도 도입할 수 있나요?",
     "a": "네. 워크플로 빌더는 코드 없이 드래그로 설계합니다. 도입 첫 2주 동안 온보딩 매니저가 기존 업무 흐름을 함께 옮겨 드립니다."
    },
    {
     "q": "기존에 쓰는 쇼핑몰·회계 프로그램과 연동되나요?",
     "a": "국내 주요 쇼핑몰·배송·회계 서비스와 스프레드시트, 슬랙, 이메일을 기본으로 지원하며, 사내 시스템은 REST API로 연결할 수 있습니다."
    },
    {
     "q": "요금은 어떻게 되나요?",
     "a": "팀 규모와 월 실행 건수에 따라 월 구독으로 청구됩니다. 14일 무료 체험 후 결정하시면 되고, 연간 계약 시 2개월분을 할인해 드립니다."
    },
    {
     "q": "보안 인증이 있나요?",
     "a": "ISO 27001과 SOC 2 Type II를 보유하고 있으며, 데이터는 국내 리전에 암호화되어 저장됩니다."
    }
   ],
   "process": [
    "데모 요청 | 30분 온라인 화면 시연으로 팀 업무에 맞는 활용법을 확인",
    "워크플로 설계 | 기존 업무 흐름을 정리하고 자동화할 구간을 함께 설계",
    "연동·이관 | 120개 앱 연결과 기존 데이터 이관을 온보딩 매니저가 지원",
    "전사 롤아웃 | 담당자 교육과 모니터링으로 팀 전체가 쓰도록 안착"
   ],
   "labels": {
    "services": "제품",
    "works": "제품 미리보기",
    "process": "도입 과정",
    "about": "플로우킷 소개"
   },
   "channels": {
    "website_domain": "https://flowkit.kr",
    "youtube": "https://youtube.com/@flowkit",
    "instagram": "https://instagram.com/flowkit.kr",
    "google_blogger": "https://flowkit.tistory.com"
   },
   "theme_preference": {
    "selected_template": "dark-tech",
    "accent_color": "#625df5"
   }
  },
  "pack": "saas"
 },
 {
  "id": "interior",
  "label": "하루 리모델링 · 인테리어",
  "hint": "아파트 리모델링·주방·욕실",
  "suggest": 6,
  "pack": "interior",
  "profile": {
   "company_id": "haru-remodeling",
   "meta": {
    "name": "하루 리모델링",
    "brand_short": "haru",
    "ceo": "김도윤",
    "business_number": "",
    "show_business_number": false,
    "founded_date": "2018-03-02",
    "primary_category": "interior",
    "business_type": [
     "주거 인테리어",
     "주방·욕실 리모델링",
     "목공·수납",
     "도배·도장"
    ]
   },
   "brand": {
    "headline": "낡은 집을, 다시 살고 싶은 집으로.",
    "subheadline": "서울·수도권 아파트 전문. 설계부터 철거·목공·마감까지 한 팀이 책임지고 6주 안에 마무리합니다.",
    "summary": "하루 리모델링은 2018년부터 아파트와 빌라의 주거 공간을 전문으로 고쳐 온 인테리어 팀입니다. 생활 동선을 먼저 설계하고 목공·타일·도장·전기까지 한 현장 팀이 끝까지 맡아 기간과 비용을 투명하게 지킵니다.",
    "tone": "warm_minimal",
    "cta_primary": {
     "label": "무료 견적 상담",
     "action_type": "tel",
     "value": "1533-2840"
    }
   },
   "services": [
    {
     "id": "full-remodel",
     "title": "아파트 전체 리모델링",
     "short_desc": "오래된 아파트를 생활 동선에 맞게 다시 설계하고 철거부터 마감까지 한 번에 진행합니다.",
     "bullets": [
      "3D 도면 사전 설계",
      "6주 공정 관리",
      "자재 견적 투명 공개"
     ],
     "highlight": true
    },
    {
     "id": "kitchen-bath",
     "title": "주방·욕실 교체",
     "short_desc": "주방과 욕실만 빠르게. 수전·타일·수납장을 취향에 맞춰 바꿉니다.",
     "bullets": [
      "3일~2주 단기 공사",
      "타일·수전 브랜드 선택",
      "방수·배관 점검 포함"
     ]
    },
    {
     "id": "custom-wood",
     "title": "목공·수납장 맞춤 제작",
     "short_desc": "붙박이장, 거실장, 책장을 현장 치수에 맞춰 제작합니다.",
     "bullets": [
      "E0 등급 친환경 자재",
      "현장 맞춤 시공",
      "LED 간접조명 옵션"
     ]
    },
    {
     "id": "finish",
     "title": "도배·도장·필름",
     "short_desc": "벽지, 도장, 가구 필름까지 마감만 깔끔하게 정리합니다.",
     "bullets": [
      "친환경 벽지",
      "곰팡이·균열 보수",
      "1~3일 마감"
     ]
    }
   ],
   "trust_points": [
    {
     "label": "누적 시공",
     "value": "1,480가구"
    },
    {
     "label": "평균 공사 기간",
     "value": "6주"
    },
    {
     "label": "고객 만족도",
     "value": "4.9 / 5.0"
    },
    {
     "label": "A/S 보증",
     "value": "2년"
    }
   ],
   "regions": [
    "송파",
    "강남",
    "분당",
    "판교",
    "수도권 전지역"
   ],
   "process": [
    "상담·실측 | 현장을 직접 보고 생활 불편과 예산을 함께 정리",
    "제안·도면 | 3D 도면과 자재표, 확정 견적을 드립니다",
    "시공 | 전담 현장팀이 매일 공정 사진을 공유",
    "완공·A/S | 최종 점검 후 2년 A/S 보증"
   ],
   "faq": [
    {
     "q": "공사 기간은 얼마나 걸리나요?",
     "a": "전체 리모델링은 평균 6주, 주방·욕실 교체는 3일에서 2주 정도 걸립니다. 일정표를 계약서에 명시해 드립니다."
    },
    {
     "q": "견적은 무료인가요?",
     "a": "현장 실측과 3D 도면, 자재표까지 무료로 제공합니다. 추가 비용이 생기면 착공 전에 반드시 서면으로 안내합니다."
    },
    {
     "q": "거주 중에도 공사가 가능한가요?",
     "a": "가능합니다. 먼지 차단과 소음 시간대를 협의하고 매일 공정 사진을 공유해 드립니다."
    }
   ],
   "contact": {
    "phone_main": "1533-2840",
    "email": "hello@haruremodel.kr",
    "address_display": "서울특별시 송파구 올림픽로 300, 5층",
    "business_hours": "평일 09:00 ~ 19:00 (주말 상담 예약)"
   },
   "channels": {
    "website_domain": "https://haruremodel.kr",
    "instagram": "https://instagram.com/haru.remodel",
    "naver_blog": "https://blog.naver.com/haruremodel"
   },
   "theme_preference": {
    "selected_template": "clean-corporate",
    "accent_color": "#a5582b"
   },
   "labels": {
    "services": "공사 분야",
    "works": "시공 사례",
    "process": "진행 과정",
    "about": "하루 리모델링 소개"
   }
  }
 },
 {
  "id": "clinic",
  "label": "바른미소 치과 · 클리닉",
  "hint": "강남 치과 · 예약·진료 안내",
  "suggest": 9,
  "pack": "clinic",
  "profile": {
   "company_id": "barunsmile-dental",
   "meta": {
    "name": "바른미소 치과",
    "brand_short": "barun",
    "ceo": "박서연",
    "business_number": "",
    "show_business_number": false,
    "founded_date": "2016-05-10",
    "primary_category": "clinic",
    "business_type": [
     "치과",
     "임플란트",
     "투명교정",
     "예방 진료"
    ]
   },
   "brand": {
    "headline": "무서운 치과 말고, 편안한 치과.",
    "subheadline": "강남역 4번 출구. 상담부터 치료 후 관리까지 같은 의료진이 책임집니다.",
    "summary": "바른미소 치과는 충치·신경치료부터 임플란트, 교정까지 한 의료진이 꾸준히 돌보는 동네 치과입니다. 설명을 먼저 듣고 결정할 수 있도록 모든 진료를 사진과 함께 안내합니다.",
    "tone": "calm_clinical",
    "cta_primary": {
     "label": "진료 예약하기",
     "action_type": "tel",
     "value": "02-555-2875"
    }
   },
   "services": [
    {
     "id": "checkup",
     "title": "예방·정기 검진",
     "short_desc": "3D 촬영과 구강 검진으로 문제를 초기에 발견하고 스케일링으로 관리합니다.",
     "bullets": [
      "연 1회 정기 검진 안내",
      "스케일링·불소 도포",
      "보험 적용 진료"
     ],
     "highlight": true
    },
    {
     "id": "cavity",
     "title": "충치·신경치료",
     "short_desc": "통증을 줄이는 마취와 세밀한 치료로 자연치아를 최대한 살립니다.",
     "bullets": [
      "미세 현미경 진료",
      "치료 전후 사진 안내",
      "당일 예약 가능"
     ]
    },
    {
     "id": "implant",
     "title": "임플란트",
     "short_desc": "3D 진단 후 환자 뼈에 맞는 식립 계획을 세우고 단계별로 설명합니다.",
     "bullets": [
      "3D CT 사전 진단",
      "평생 관리 프로그램",
      "보증 기간 안내"
     ]
    },
    {
     "id": "ortho",
     "title": "투명교정",
     "short_desc": "눈에 덜 띄는 투명 장치로 일상 속에서 편하게 교정합니다.",
     "bullets": [
      "디지털 치료 계획",
      "정기 점검 알림",
      "분할 결제 가능"
     ]
    }
   ],
   "trust_points": [
    {
     "label": "누적 진료 환자",
     "value": "12,000+명"
    },
    {
     "label": "의료진 경력",
     "value": "15년+"
    },
    {
     "label": "야간 진료",
     "value": "평일 19시"
    },
    {
     "label": "리뷰 평가",
     "value": "4.9 / 5.0"
    }
   ],
   "regions": [
    "강남역",
    "역삼",
    "선릉",
    "대치동",
    "서초"
   ],
   "process": [
    "예약 | 전화·온라인으로 원하는 시간에 예약",
    "상담·검사 | 3D 촬영과 상담으로 상태를 자세히 설명",
    "치료 | 마취·통증 관리부터 환자 맞춤 계획으로 진행",
    "관리 | 정기 검진과 사후 관리 안내"
   ],
   "faq": [
    {
     "q": "예약 없이 방문해도 진료받을 수 있나요?",
     "a": "가능하지만 대기 시간이 길어질 수 있어 전화나 온라인 예약을 권합니다. 당일 예약 가능 시간을 안내해 드립니다."
    },
    {
     "q": "치료 전 견적을 미리 알 수 있나요?",
     "a": "검사와 상담 후 가능한 치료 방법과 비용을 비교해 서면으로 안내합니다. 동의 없이 치료를 진행하지 않습니다."
    },
    {
     "q": "야간 진료도 하나요?",
     "a": "평일은 저녁 7시까지, 토요일은 오후 2시까지 진료합니다. 일요일과 공휴일은 휴진입니다."
    }
   ],
   "contact": {
    "phone_main": "02-555-2875",
    "email": "hello@barunsmile.kr",
    "address_display": "서울특별시 강남구 테헤란로 8길 21, 3층",
    "business_hours": "평일 09:30 ~ 19:00 · 토 09:30 ~ 14:00 (일·공휴일 휴진)"
   },
   "channels": {
    "website_domain": "https://barunsmile.kr",
    "naver_blog": "https://blog.naver.com/barunsmile",
    "instagram": "https://instagram.com/barunsmile.dental",
    "kakao_channel": "http://pf.kakao.com/_barunsmile"
   },
   "theme_preference": {
    "selected_template": "clean-corporate",
    "accent_color": "#1c9a8b"
   },
   "labels": {
    "services": "진료 항목",
    "works": "진료 공간",
    "process": "진료 과정",
    "about": "바른미소 치과 소개"
   }
  }
 }
];
;(function(){
  var packs = window.IMAGE_PACKS || [];
  function packOf(id) { for (var i = 0; i < packs.length; i++) if (packs[i].id === id) return packs[i]; return null; }
  window.PRESETS.forEach(function (p) {
    var pk = packOf(p.pack);
    if (!pk) return;
    var a = p.profile.assets = p.profile.assets || {};
    a.hero_image_path = pk.hero;
    a.gallery = pk.gallery.map(function (g) { return { path: g.path, caption: g.caption, region: '', is_ai_reference: true }; });
    a.image_pack = pk.id;
  });
})();
