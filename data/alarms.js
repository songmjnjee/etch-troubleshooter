// 알람 데이터 (이 파일이 원본입니다. 여기서 직접 수정하세요)
window.ALARM_DATA = {
  "_note": "가상 시나리오입니다. 특정 회사의 실제 알람 코드·매뉴얼이 아니며 식각 장비 일반 지식 기반 초안입니다. 학습 내용으로 검토·수정하세요.",
  "alarms": [
    {
      "id": "RF-001",
      "name": "RF Reflected Power High",
      "system": "RF / 매칭 네트워크",
      "severity": "High",
      "symptom": "반사전력이 설정 한계를 초과하여 공정 중단",
      "causes": [
        { "cause": "매칭 네트워크 커패시터 열화·튜닝 불량", "likelihood": 40 },
        { "cause": "RF 케이블·커넥터 접촉 불량", "likelihood": 30 },
        { "cause": "챔버 내벽 오염으로 인한 임피던스 변화", "likelihood": 20 },
        { "cause": "RF 제너레이터 출력 이상", "likelihood": 10 }
      ],
      "checks": [
        "알람 발생 시점의 레시피·스텝·압력 확인",
        "RF 케이블·커넥터 체결 및 변색 확인",
        "매칭 네트워크 튜닝 위치(Load/Tune) 로그 확인",
        "더미 로드로 제너레이터 단독 출력 확인",
        "챔버 오염 상태 확인 후 필요 시 클린/PM 진행"
      ],
      "parts": ["RF 케이블", "매칭 네트워크 커패시터"]
    },
    {
      "id": "PRS-001",
      "name": "Chamber Pressure Unstable",
      "system": "진공 / 압력 제어",
      "severity": "High",
      "symptom": "압력이 설정값 주변에서 헌팅하거나 목표 압력에 도달하지 못함",
      "causes": [
        { "cause": "스로틀 밸브 이상·오염", "likelihood": 35 },
        { "cause": "압력 게이지(Baratron) 오프셋·고장", "likelihood": 25 },
        { "cause": "가스 유량(MFC) 불안정", "likelihood": 20 },
        { "cause": "배기 라인·드라이펌프 성능 저하", "likelihood": 20 }
      ],
      "checks": [
        "게이지 값이 다른 게이지와 일치하는지 확인",
        "스로틀 밸브 위치 로그와 동작 확인",
        "MFC 유량 설정값 대비 실제 유량 확인",
        "드라이펌프 전류·온도·소음 확인",
        "배기 라인 막힘 및 부산물 적층 확인"
      ],
      "parts": ["스로틀 밸브", "압력 게이지", "드라이펌프"]
    },
    {
      "id": "ESC-001",
      "name": "He Backside Leak High",
      "system": "ESC / 웨이퍼 냉각",
      "severity": "High",
      "symptom": "He 백사이드 유량이 기준 초과 또는 압력 유지 불가",
      "causes": [
        { "cause": "웨이퍼 척킹 불량 또는 웨이퍼 휨", "likelihood": 35 },
        { "cause": "ESC 표면 마모·오염", "likelihood": 30 },
        { "cause": "포커스링 마모로 인한 실링 불량", "likelihood": 20 },
        { "cause": "He 라인 피팅 리크", "likelihood": 15 }
      ],
      "checks": [
        "특정 웨이퍼·로트에서만 발생하는지 확인",
        "척킹 전압·전류 로그 확인",
        "He 라인 리크 체크 수행",
        "ESC 표면 및 포커스링 마모 육안 확인",
        "필요 시 ESC 교체 또는 컨디셔닝"
      ],
      "parts": ["ESC", "포커스링", "He 라인 피팅"]
    },
    {
      "id": "ESC-002",
      "name": "ESC Chucking Error",
      "system": "ESC / 웨이퍼 냉각",
      "severity": "High",
      "symptom": "웨이퍼 척킹 실패 또는 디척킹 불량(웨이퍼 잔류)",
      "causes": [
        { "cause": "ESC DC 전원 이상", "likelihood": 30 },
        { "cause": "ESC 표면 잔류 전하·유전층 열화", "likelihood": 30 },
        { "cause": "플라즈마 조건 불량으로 디척킹 실패", "likelihood": 25 },
        { "cause": "리프트핀 동작 이상", "likelihood": 15 }
      ],
      "checks": [
        "척킹·디척킹 전압 파형 확인",
        "디척킹 레시피(플라즈마 조건) 확인",
        "리프트핀 동작 및 높이 확인",
        "ESC 절연·저항 측정"
      ],
      "parts": ["ESC", "ESC DC 전원", "리프트핀"]
    },
    {
      "id": "EP-001",
      "name": "Endpoint Not Detected",
      "system": "공정 모니터링 / OES",
      "severity": "Medium",
      "symptom": "엔드포인트 신호가 검출되지 않아 타임 아웃으로 스텝 종료",
      "causes": [
        { "cause": "OES 뷰포트 윈도우 오염", "likelihood": 40 },
        { "cause": "광섬유·분광기 신호 감도 저하", "likelihood": 25 },
        { "cause": "엔드포인트 알고리즘 파라미터 부적합", "likelihood": 20 },
        { "cause": "식각 대상 막 면적이 작아 신호 약함", "likelihood": 15 }
      ],
      "checks": [
        "OES 스펙트럼 강도를 정상 이력과 비교",
        "뷰포트 윈도우 오염 확인",
        "광섬유 체결 상태 확인",
        "엔드포인트 파장·임계값 설정 확인"
      ],
      "parts": ["OES 뷰포트 윈도우", "광섬유"]
    },
    {
      "id": "GAS-001",
      "name": "MFC Flow Deviation",
      "system": "가스 공급",
      "severity": "Medium",
      "symptom": "MFC 실제 유량이 설정 유량과 편차 초과",
      "causes": [
        { "cause": "MFC 제로 드리프트 또는 캘리브레이션 틀어짐", "likelihood": 35 },
        { "cause": "가스 공급 압력 부족", "likelihood": 25 },
        { "cause": "가스 라인 필터 막힘", "likelihood": 25 },
        { "cause": "MFC 밸브 고장", "likelihood": 15 }
      ],
      "checks": [
        "가스 공급 압력 확인",
        "MFC 제로 확인 및 필요 시 재보정",
        "가스 라인 필터 상태 확인",
        "다른 MFC와 교차 비교"
      ],
      "parts": ["MFC", "가스 라인 필터"]
    },
    {
      "id": "PTC-001",
      "name": "Particle Count High",
      "system": "챔버 / 오염 관리",
      "severity": "High",
      "symptom": "웨이퍼 파티클 수가 관리 기준 초과",
      "causes": [
        { "cause": "챔버 내벽·라이너 부산물 박리", "likelihood": 35 },
        { "cause": "샤워헤드 홀 막힘·오염", "likelihood": 25 },
        { "cause": "포커스링 등 소모품 마모", "likelihood": 20 },
        { "cause": "웨이퍼 이송 중 오염", "likelihood": 20 }
      ],
      "checks": [
        "파티클이 증가한 시점과 PM 이후 경과 RF 시간 비교",
        "파티클 맵 패턴(위치) 확인",
        "챔버 내부 육안 및 라이너 상태 확인",
        "이송 로봇·로드락 경로 확인",
        "시즈닝(컨디셔닝) 후 재측정"
      ],
      "parts": ["챔버 라이너", "샤워헤드", "포커스링"]
    },
    {
      "id": "PRC-001",
      "name": "Etch Rate / Uniformity Out of Spec",
      "system": "공정 결과",
      "severity": "High",
      "symptom": "식각률 저하 또는 웨이퍼 내 균일도 규격 이탈",
      "causes": [
        { "cause": "챔버 컨디션 변화(PM 주기 초과)", "likelihood": 35 },
        { "cause": "포커스링 마모로 가장자리 균일도 저하", "likelihood": 25 },
        { "cause": "가스 유량·압력 편차", "likelihood": 20 },
        { "cause": "웨이퍼 온도 분포 이상", "likelihood": 20 }
      ],
      "checks": [
        "식각률 추이 그래프에서 점진/급변 여부 확인",
        "균일도 맵 패턴 확인(센터/엣지)",
        "가스·압력·RF 로그를 직전 정상 로트와 비교",
        "포커스링 마모량 측정",
        "필요 시 PM 후 시즈닝 및 재검증"
      ],
      "parts": ["포커스링", "챔버 라이너"]
    }
  ]
}
;
