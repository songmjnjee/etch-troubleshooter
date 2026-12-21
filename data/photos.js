// 실제 장비 사진 (위키미디어 공용, 자유 이용 라이선스). 사진은 원본 그대로이며 출처를 함께 표시한다.
const WM = 'https://upload.wikimedia.org/wikipedia/commons/thumb/';
window.PHOTOS = {
  rie: { src: WM + 'c/cd/Reactive_Ion_Etcher.JPG/960px-Reactive_Ion_Etcher.JPG', title: '반응성 이온 식각(RIE) 장비',
    cap: '대학 연구실의 RIE 장비. 왼쪽 은색 원통 아래가 챔버, 오른쪽이 조작용 컴퓨터예요.',
    by: 'AlabamaUSA', lic: 'CC BY-SA 3.0', licUrl: 'https://creativecommons.org/licenses/by-sa/3.0', page: 'https://commons.wikimedia.org/wiki/File:Reactive_Ion_Etcher.JPG' },
  backend: { src: WM + '3/30/Reactive-ion_etching_system_back_end_at_LAAS_0503.jpg/960px-Reactive-ion_etching_system_back_end_at_LAAS_0503.jpg', title: '식각 장비의 뒷모습',
    cap: '가스 배관, 펌프, 배기 덕트가 빽빽해요. CS엔지니어가 정비할 때 가장 많이 들여다보는 곳이에요.',
    by: 'Guillaume Paumier', lic: 'CC BY-SA 3.0', licUrl: 'https://creativecommons.org/licenses/by-sa/3.0', page: 'https://commons.wikimedia.org/wiki/File:Reactive-ion_etching_system_back_end_at_LAAS_0503.jpg' },
  plasma: { src: WM + 'f/fc/Oxygen_Plasma_Cleaning.JPG/960px-Oxygen_Plasma_Cleaning.JPG', title: '켜진 플라즈마',
    cap: '산소 플라즈마가 파랗게 빛나는 모습(100mTorr, RF 50W). 식각 챔버 안에서도 이렇게 빛이 나요.',
    by: 'Maxfisch', lic: 'CC0', licUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', page: 'https://commons.wikimedia.org/wiki/File:Oxygen_Plasma_Cleaning.JPG' },
  turbo: { src: WM + 'd/df/Turbomolecular_pump_1.jpg/960px-Turbomolecular_pump_1.jpg', title: '터보 펌프 내부',
    cap: '수많은 날개가 고속으로 돌며 기체 분자를 밖으로 쳐내 고진공을 만들어요.',
    by: 'Karelj', lic: '퍼블릭 도메인', licUrl: '', page: 'https://commons.wikimedia.org/wiki/File:Turbomolecular_pump_1.jpg' },
  mfc: { src: WM + 'e/e5/Massflow_gas_flow_controller.jpg/960px-Massflow_gas_flow_controller.jpg', title: '가스 유량 제어기',
    cap: '가스가 정해진 양만큼 흐르도록 제어하는 장치(MFC 계열). 화면 숫자가 유량이에요.',
    by: 'ரோஜா', lic: 'CC BY-SA 3.0', licUrl: 'https://creativecommons.org/licenses/by-sa/3.0', page: 'https://commons.wikimedia.org/wiki/File:Massflow_gas_flow_controller.jpg' },
  wafer: { src: WM + 'e/eb/12-inch_silicon_wafer.jpg/960px-12-inch_silicon_wafer.jpg', title: '12인치(300mm) 웨이퍼',
    cap: '칩이 바둑판처럼 새겨진 웨이퍼. 식각 장비 하나가 이런 웨이퍼를 하루에 수백 장 처리해요.',
    by: 'Peellden', lic: 'CC BY-SA 3.0', licUrl: 'https://creativecommons.org/licenses/by-sa/3.0', page: 'https://commons.wikimedia.org/wiki/File:12-inch_silicon_wafer.jpg' },
  cleanroom: { src: WM + '5/50/Clean_room.jpg/960px-Clean_room.jpg', title: '반도체 클린룸',
    cap: '방진복을 입고 일하는 클린룸. 노란 조명은 감광액이 빛에 반응하지 않도록 쓰는 거예요.',
    by: 'Duk (업로더)', lic: '퍼블릭 도메인', licUrl: '', page: 'https://commons.wikimedia.org/wiki/File:Clean_room.jpg' }
};
// 장비 해부도 부품 → 사진
window.PART_PHOTO = { gas: 'mfc', plasma: 'plasma', vacuum: 'turbo', esc: 'wafer' };
