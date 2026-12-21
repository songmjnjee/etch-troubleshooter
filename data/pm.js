// PM(예방정비) 데이터 - 가상 값입니다. 실제 장비 사양이 아닙니다.
// interval: 교체 주기(RF 가동시간, 시간 단위) / initial: 현재까지 사용한 시간(시작값)
window.PM_DATA = {
  consumables: [
    { name: "포커스링",       interval: 300 },
    { name: "샤워헤드",       interval: 500 },
    { name: "챔버 라이너",    interval: 400 },
    { name: "챔버 O-ring",    interval: 200 },
    { name: "ESC",            interval: 1000 },
    { name: "OES 뷰포트 윈도우", interval: 250 }
  ],
  equipment: [
    { id: "ETCH-01", initial: { "포커스링": 120, "샤워헤드": 210, "챔버 라이너": 95,  "챔버 O-ring": 60,  "ESC": 400, "OES 뷰포트 윈도우": 80 } },
    { id: "ETCH-02", initial: { "포커스링": 285, "샤워헤드": 330, "챔버 라이너": 350, "챔버 O-ring": 150, "ESC": 760, "OES 뷰포트 윈도우": 200 } },
    { id: "ETCH-03", initial: { "포커스링": 40,  "샤워헤드": 460, "챔버 라이너": 150, "챔버 O-ring": 195, "ESC": 910, "OES 뷰포트 윈도우": 120 } },
    { id: "ETCH-04", initial: { "포커스링": 200, "샤워헤드": 100, "챔버 라이너": 380, "챔버 O-ring": 110, "ESC": 150, "OES 뷰포트 윈도우": 245 } }
  ]
};
