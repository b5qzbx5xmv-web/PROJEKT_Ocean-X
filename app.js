'use strict';

const specificationGroups = [
  {
    "id": "hull",
    "title": "선체",
    "rows": [
      [
        "개발·활용 분야",
        "해양 사고 초기 대응 및 구조기술 개발",
        "수색·탐지·구조 보조 AC/RC USV"
      ],
      [
        "선형",
        "비대칭 쌍동선",
        "차인·너클라인 · 포켓형 선미"
      ],
      [
        "전장 × 총폭",
        "1.200 × 0.520 m"
      ],
      [
        "데미헐 폭",
        "0.140 m"
      ],
      [
        "데미헐 순간격",
        "0.240 m",
        "선체 내측 간격"
      ],
      [
        "데미헐 중심선 간격",
        "약 0.380 m"
      ],
      [
        "선체 깊이",
        "약 0.206 m"
      ],
      [
        "설계흘수",
        "0.120 m"
      ],
      [
        "설계 배수용적",
        "0.02581 m³",
        "흘수 0.120 m · 무트림"
      ],
      [
        "설계 배수질량",
        "약 26.45 kg",
        "해수 밀도 1,025 kg/m³"
      ],
      [
        "주요 구조",
        "우레탄 코어 · FRP / 유리섬유 적층",
        "갑판 목재 보강 · 프로파일 골조"
      ],
      [
        "CFD 평가속도",
        "1.042 m/s · Fr ≈ 0.304",
        "전장 1.200 m"
      ],
      [
        "G₀M 형상 기반 참고 계산값",
        "약 0.308 m",
        "흘수 0.120 m · KMT 0.423 m · 선체 형상 중심 높이 0.11457 m"
      ],
      [
        "초기 복원성 GM 항목 참고 비교",
        "GM 항목 참고 기준 만족 · 0.308 m ≥ 0.150 m",
        "선박복원성기준 제19조제1호·제20조제5호 참고 · GM 항목에 한정한 비교"
      ]
    ]
  },
  {
    "id": "propulsion",
    "title": "추진",
    "rows": [
      [
        "추진 구성",
        "양현 독립 차동추진",
        "좌현·우현 독립 추력 제어"
      ],
      [
        "추진기",
        "APISQUEEN U92 × 2"
      ],
      [
        "지원 전압",
        "12–24 V"
      ],
      [
        "U92-150KV 추력",
        "9.2 kgf / 기 @ 24 V"
      ],
      [
        "전자변속기",
        "APISQUEEN Lightning ESC × 2",
        "2–6S Li-Po · 35 A / 45 A 옵션 · BEC 미탑재"
      ],
      [
        "ESC 제어 입력",
        "PWM 1,000–2,000 μs",
        "중립 1,500 μs"
      ],
      [
        "비상정지",
        "Push-Lock / Turn-Reset 스위치 · 릴레이",
        "추진 전원 차단"
      ]
    ]
  },
  {
    "id": "power",
    "title": "전원",
    "rows": [
      [
        "센서·컴퓨터 계통",
        "Camping Battery · NEXT-408PB-UPS × 2",
        "배터리 1: Intel NUC + Logicam · 배터리 2: VLP-16 LiDAR"
      ],
      [
        "Camping Battery 용량",
        "153.18 Wh / 개 · 2개 총 306.36 Wh",
        "공칭 에너지"
      ],
      [
        "Camping Battery 팩",
        "11.1 V · 13.8 Ah"
      ],
      [
        "Camping Battery DC 입력",
        "15 V / 2 A"
      ],
      [
        "Camping Battery USB-C",
        "입·출력 20 V / 2.25 A · 최대 45 W"
      ],
      [
        "Camping Battery USB",
        "USB 출력 5 V / 3 A · QC3.0 출력 5 V / 3 A 또는 9 V / 2 A"
      ],
      [
        "Camping Battery DC 출력",
        "12 V / 10 A · 최대 120 W"
      ],
      [
        "Camping Battery AC 출력",
        "220 V · 60 Hz · 180 W"
      ],
      [
        "추진계통 Li-Po Battery",
        "RC9 Power Pack · 4S · 14.8 V · 8,200 mAh",
        "4셀 · 100–200C · ESC·쓰러스터·Pixhawk 전원보드"
      ],
      [
        "Li-Po 공칭 에너지",
        "121.36 Wh",
        "14.8 V × 8.2 Ah"
      ],
      [
        "Li-Po 크기",
        "139 × 49 × 47 mm",
        "RC9 4s8200"
      ],
      [
        "고부하 환경 가정 운용시간",
        "약 40분 · 고부하 환경 가정",
        "실제 테스트·로그 데이터 기반 분석 · 총 평균전류 10 A 가정 · 정격 용량 80% 사용"
      ]
    ]
  },
  {
    "id": "sensing",
    "title": "인지·항법",
    "rows": [
      [
        "3D LiDAR",
        "Velodyne VLP-16",
        "16채널 · 수평 360° · 수직 30°"
      ],
      [
        "LiDAR 측정·출력",
        "최대 100 m · 회전 5–20 Hz",
        "거리 정확도 ±3 cm"
      ],
      [
        "LiDAR 전원·통신",
        "8 W · Ethernet",
        "IP67"
      ],
      [
        "카메라",
        "Novelview Logicam NC2020",
        "영상 기반 표적 인식"
      ],
      [
        "GNSS",
        "U-blox EVK-F9P-01-00",
        "ZED-F9P L1/L2 · RTK · USB Type-C"
      ],
      [
        "위치·자세 추정",
        "GNSS + Pixhawk 4 관성 센서",
        "위치 · 선수방향 · 롤 · 피치"
      ]
    ]
  },
  {
    "id": "control",
    "title": "연산·제어",
    "rows": [
      [
        "운용 모드",
        "AC / RC",
        "자율 제어 · 원격조종"
      ],
      [
        "연산 장치",
        "Intel NUC 10FNH",
        "10세대 Intel Core · Tall 섀시"
      ],
      [
        "컴퓨터 크기·입력",
        "117 × 112 × 51 mm · DC 19 V"
      ],
      [
        "메모리·저장장치",
        "DDR4-2666 SO-DIMM 2슬롯 · M.2 / 2.5인치 베이",
        "RAM·SSD 선택 구성"
      ],
      [
        "컴퓨터 인터페이스",
        "HDMI 2.0a · Thunderbolt 3 · Gigabit Ethernet"
      ],
      [
        "항법·제어기",
        "Holybro Pixhawk 4",
        "STM32F765 Cortex-M7 · 216 MHz · Flash 2 MB / RAM 512 KB"
      ],
      [
        "주변 장치 제어",
        "Arduino Mega 2560 Rev3",
        "16 MHz · 디지털 I/O 54개 · 아날로그 입력 16개 · UART 4개"
      ],
      [
        "원격조종",
        "Flysky FS-i6 + FS-iA6B",
        "6채널 · 2.4 GHz AFHDS 2A"
      ],
      [
        "USB 허브",
        "Actto HUB-50",
        "컴퓨터 USB 포트 확장 · 주변 장치 연결"
      ],
      [
        "운항 소프트웨어",
        "ROS 2 · MAVROS / MAVLink · ArduPilot Rover",
        "센서 처리 · 경로 계획 · 추진 제어"
      ],
      [
        "임무 기능",
        "경로 추종 · 장애물 회피 · 표식 도킹 · 부표 탐색"
      ],
      [
        "운용 보조 장비",
        "TFX156T 모니터 · Hagibis Cast Pro",
        "운용 화면 출력 · 무선 영상 전송"
      ]
    ]
  }
];

const references = [
  {title:'국가법령정보센터 · 선박복원성기준',note:'해양수산부고시 제2025-14호 · 제19조제1호·제20조제5호 · 쌍동선·다동선 GM 조건 참고 비교',url:'https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000253656&chrClsCd=010201'},
  {title:'261 선체 형상 및 정수력 계산',note:'T=0.120m · HYDROT KMT=0.423m · STL 형상 중심 높이≈0.11457m · GM 항목 참고 비교',url:null},
  {title:'KABOAT 2026 i-Tricat261 기술·설계 보고서',note:'선체 설계 · 제작 · 탑재 장비 · 자율운항 알고리즘',url:null},
  {title:'사용자 지정 구성 변경',note:'Novelview Logicam NC2020 · Intel NUC 10FNH',url:null},
  {title:'APISQUEEN 기존 U92 제조사 소개',note:'U92-150KV · 12–24 V',url:'https://www.youtube.com/watch?v=CKjoLA9I7Hg'},
  {title:'APISQUEEN Lightning ESC',note:'35 A / 45 A · 2–6S · BEC 미탑재',url:'https://www.waterproofmotor.com/products/apisqueen-24v-45a-35a-2-6s-esc-for-underwater-thruster-motor-rov'},
  {title:'APISQUEEN ESC PWM 입력',note:'PWM 펄스폭 · 중립 입력',url:'https://www.underwaterthruster.com/products/apisqueen-2-6s-35a-45a-waterproof-bi-directional-esc-no-bec-for-underwater-thruster-motor-rov'},
  {title:'RC9 4s8200 기본 제품',note:'14.8 V · 8,200 mAh · 크기 · 커넥터',url:'https://rc9.co.kr/product/detail.html?cate_no=388&display_group=1&product_no=57072'},
  {title:'Intel NUC 10 Performance 공식 제품 소개서',note:'NUC 10 Performance · Tall 섀시',url:'https://www.intel.com/content/dam/www/public/us/en/documents/product-briefs/nuc-10-performance-brief.pdf'},
  {title:'Intel NUC10FN 기술 사양',note:'NUC10i3/i5/i7FN · NUC10FNH',url:'https://cdrdv2-public.intel.com/841263/NUC10i357FN_TechProdSpec.pdf'},
  {title:'Velodyne VLP-16 제조사 데이터시트',note:'VLP-16 · 63-9229 Rev H · CIDCO 보관본',url:'https://www.cidco.ca/sites/default/files/%C3%89quipements%20CIDCO/Lidar%20velodyne%203D.pdf'},
  {title:'Holybro Pixhawk 4 공식 사양',note:'Pixhawk 4 하드웨어',url:'https://holybro.com/products/pixhawk-4'},
  {title:'U-blox EVK-F9P-01 사용자 가이드',note:'RTK · GNSS · USB 인터페이스',url:'https://content.u-blox.com/sites/default/files/documents/EVK-F9P-01_UserGuide_UBX-22038408.pdf'},
  {title:'Arduino Mega 2560 Rev3 공식 사양',note:'Mega 2560 Rev3',url:'https://docs.arduino.cc/hardware/mega-2560/'},
  {title:'Flysky FS-i6',note:'6채널 · AFHDS 2A',url:'https://www.flysky-cn.com/fsi6'},
  {title:'Flysky FS-iA6B',note:'FS-iA6B 수신기',url:'https://www.flysky-cn.com/ia6b-canshu'},
  {title:'NC2020 제품 식별 자료',note:'Novelview · Logicam NC2020',url:'https://m.emart.ssg.com/item/appItemInfoPopup.ssg?infoType=12&itemId=1000045127034&salestrNo=6005&siteNo=6001'}
];

function el(tag,className,text) {
  const node=document.createElement(tag);
  if(className) node.className=className;
  if(text!==undefined) node.textContent=text;
  return node;
}

let selectedCategory='all';
const search=document.querySelector('#spec-query');
function renderSpecs() {
  const query=search.value.trim().toLocaleLowerCase();
  const host=document.querySelector('#spec-groups');
  const fragment=document.createDocumentFragment();
  let count=0;
  specificationGroups.forEach(group=>{
    if(selectedCategory!=='all'&&selectedCategory!==group.id) return;
    const rows=group.rows.filter(row=>!query||`${group.title} ${row.join(' ')}`.toLocaleLowerCase().includes(query));
    if(!rows.length)return;
    const section=el('section','spec-group');
    const heading=el('h3','spec-group-title',group.title);heading.id=`group-${group.id}`;section.setAttribute('aria-labelledby',heading.id);
    const table=el('table','spec-table');table.setAttribute('aria-label',`${group.title} 사양`);
    const cols=document.createElement('colgroup');cols.append(el('col'),el('col'));table.append(cols);
    const tbody=document.createElement('tbody');
    rows.forEach(([label,value,note])=>{
      const row=el('tr');const th=el('th',null,label);th.scope='row';const td=el('td');td.append(el('strong',null,value));
      if(note)td.append(el('span','spec-note',note));
      row.append(th,td);tbody.append(row);count++;
    });
    table.append(tbody);section.append(heading,table);fragment.append(section);
  });
  host.replaceChildren(fragment);
  document.querySelector('#spec-count').textContent=`${count}개 사양 항목`;
  document.querySelector('#empty-specs').hidden=count!==0;
}
document.querySelectorAll('[data-category]').forEach(button=>{
  button.addEventListener('click',()=>{
    selectedCategory=button.dataset.category;
    document.querySelectorAll('[data-category]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    renderSpecs();
  });
});
search.addEventListener('input',renderSpecs);
document.querySelector('#reset-specs').addEventListener('click',()=>{
  search.value='';document.querySelector('[data-category="all"]').click();search.focus();
});
renderSpecs();

document.querySelector('#download-specs').addEventListener('click',()=>{
  const csvCell=value=>`"${String(value??'').replaceAll('"','""')}"`;
  const lines=[['제품','분류','항목','사양','조건 및 참고']];
  specificationGroups.forEach(group=>group.rows.forEach(row=>lines.push(['Ocean X',group.title,row[0],row[1],row[2]??''])));
  const csv='\uFEFF'+lines.map(row=>row.map(csvCell).join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  const link=el('a');link.href=url;link.download='OceanX_제품사양_20261126.csv';document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  showToast('전체 사양표 CSV 저장');
});
let toastTimer;
function showToast(text){const node=document.querySelector('#toast');node.textContent=text;node.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('visible'),3500);}

const imageViews={isometric:{src:'https://itr261-product-demo.graciousyarrow32.chatgpt.site/assets/boat-isometric.png',alt:'Ocean X 등각 설계 렌더링'},side:{src:'https://itr261-product-demo.graciousyarrow32.chatgpt.site/assets/boat-side.png',alt:'Ocean X 측면 설계 렌더링'},top:{src:'https://itr261-product-demo.graciousyarrow32.chatgpt.site/assets/boat-top.png',alt:'Ocean X 평면 설계 렌더링'}};
let viewTimer;
document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const image=document.querySelector('#hero-boat');const view=imageViews[button.dataset.view];
  clearTimeout(viewTimer);image.classList.add('changing');
  viewTimer=setTimeout(()=>{image.src=view.src;image.alt=view.alt;image.classList.remove('changing');},140);
}));

const missionData={
  path:{kicker:'WAYPOINT FOLLOWING',title:'GNSS 기반 경로 추종',description:'경유점 좌표 변환 · 가상 경계와 장애물 반영 · 국소 목표점 생성',metric:'GNSS',label:'경유점 기반 항법'},
  avoidance:{kicker:'TRAJECTORY-BASED APF',title:'궤적 평가 기반 장애물 회피',description:'선체 운동 예측 · 후보 궤적 생성 · 충돌·제동 검사 · 최적 경로 선택',metric:'108',label:'후보 궤적'},
  docking:{kicker:'VISUAL DOCKING',title:'영상 기반 표적 접근',description:'표식 중심·크기 분석 · 선수 정렬 · 접근 감속 · 정지·후진 제어',metric:'VISION',label:'표식 기반 제어'},
  search:{kicker:'TARGET ORBIT',title:'표적 중심 원형 탐색',description:'LiDAR 표적 선택 · 지도 좌표 고정 · 원형 목표점 생성 · 누적 선회각 판정',metric:'0.8 m',label:'목표 선회 반경'}
};
function missionSvg(kind){
  const base='<svg viewBox="0 0 500 320" role="img" aria-label="임무 알고리즘 개념도"><defs><pattern id="mission-grid" width="25" height="25" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#d6dddf"/></pattern></defs><rect x="0" y="0" width="500" height="320" rx="16" fill="url(#mission-grid)"/>';
  const boat=(x,y,rotation=0)=>`<g transform="translate(${x} ${y}) rotate(${rotation})"><path d="M-13 12V-8L-8-18-3-8v20M3 12V-8l5-10 5 10v20" fill="#203d48"/><rect x="-9" y="-5" width="18" height="13" rx="1" fill="#203d48"/></g>`;
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#d1b948" stroke="#f5f6f7" stroke-width="4"/>`;
  const caption='<text x="26" y="296" fill="#90999e" font-family="Arial,sans-serif" font-size="9" letter-spacing="2">MISSION CONCEPT</text>';
  const graphics={
    path:`<path d="M55 250L155 220 235 110 345 140 450 60" fill="none" stroke="#cad3d7" stroke-width="15" stroke-linejoin="round"/><path d="M55 250L155 220 235 110 345 140 450 60" fill="none" stroke="#436d7b" stroke-width="3" stroke-dasharray="5 6"/>${dot(55,250)}${dot(235,110)}${dot(450,60)}${boat(195,165,35)}`,
    avoidance:`<g fill="none" stroke="#c7d2d4" stroke-width="1.5"><path d="M80 250Q150 70 435 100"/><path d="M80 250Q160 120 435 140"/><path d="M80 250Q240 245 435 180"/><path d="M80 250Q200 280 435 220"/><path d="M80 250Q60 90 435 70"/></g><circle cx="250" cy="165" r="56" fill="#e4d1cb" opacity=".5"/><circle cx="250" cy="165" r="22" fill="#b47d68"/><path d="M80 250C110 120 140 75 235 70S370 80 435 55" fill="none" stroke="#436d7b" stroke-width="4"/>${boat(102,178,15)}${dot(435,55)}`,
    docking:`<path d="M180 45H370V200H345V70H205V200H180Z" fill="#bcc7ca"/><rect x="240" y="90" width="70" height="46" rx="5" fill="#d4c057"/><path d="M260 103h30v20h-30z" fill="none" stroke="#66602c" stroke-width="2"/><path d="M275 260V155" stroke="#436d7b" stroke-width="3" stroke-dasharray="6 7"/><path d="M235 245V220M315 245V220M235 180V155M315 180V155" stroke="#b3bec2" stroke-width="1"/>${boat(275,235)}`,
    search:`<circle cx="255" cy="160" r="100" fill="none" stroke="#cdd6d8" stroke-width="18"/><circle cx="255" cy="160" r="100" fill="none" stroke="#436d7b" stroke-width="3" stroke-dasharray="5 7"/><path d="M255 160L330 94" fill="none" stroke="#b3bec1" stroke-width="1.5"/>${dot(255,160)}${boat(155,160)}<text x="280" y="140" fill="#6e7d83" font-family="Arial,sans-serif" font-size="14">R = 0.8 m</text>`
  };
  return base+graphics[kind]+caption+'</svg>';
}
function selectMission(key,focus=false){
  const data=missionData[key];
  document.querySelector('#mission-kicker').textContent=data.kicker;
  document.querySelector('#mission-title').textContent=data.title;
  document.querySelector('#mission-description').textContent=data.description;
  document.querySelector('#mission-metric').textContent=data.metric;
  document.querySelector('#mission-metric-label').textContent=data.label;
  document.querySelector('#mission-graphic').innerHTML=missionSvg(key);
  const current=document.querySelector(`[data-mission="${key}"]`);
  document.querySelector('#mission-panel').setAttribute('aria-labelledby',current.id);
  document.querySelectorAll('[data-mission]').forEach(button=>{const active=button===current;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;});
  if(focus)current.focus();
}
const missionButtons=Array.from(document.querySelectorAll('[data-mission]'));
missionButtons.forEach((button,index)=>{
  button.addEventListener('click',()=>selectMission(button.dataset.mission));
  button.addEventListener('keydown',event=>{
    let next;
    if(event.key==='ArrowRight')next=(index+1)%missionButtons.length;
    else if(event.key==='ArrowLeft')next=(index-1+missionButtons.length)%missionButtons.length;
    else if(event.key==='Home')next=0;
    else if(event.key==='End')next=missionButtons.length-1;
    else return;
    event.preventDefault();selectMission(missionButtons[next].dataset.mission,true);
  });
});
selectMission('path');

const sourceHost=document.querySelector('#source-links');
sourceHost.append(el('h3',null,'제품 자료'));
const list=el('ul','source-list');
references.forEach(reference=>{
  const li=el('li');
  if(reference.url){const a=el('a',null,reference.title);a.href=reference.url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);}
  else li.append(el('strong',null,reference.title));
  li.append(el('p',null,reference.note));list.append(li);
});
sourceHost.append(list);
const dialog=document.querySelector('#sources-dialog');
let sourceOpener;
document.querySelectorAll('[data-open-sources]').forEach(button=>button.addEventListener('click',()=>{sourceOpener=button;dialog.showModal();document.documentElement.style.overflow='hidden';document.querySelector('#close-sources').focus();}));
document.querySelector('#close-sources').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();});
dialog.addEventListener('close',()=>{document.documentElement.style.overflow='';if(sourceOpener)sourceOpener.focus();});

// Independent, simultaneous muted playback with continuous native looping.
const demoVideos=Array.from(document.querySelectorAll('[data-demo-video]'));
const playbackToggle=document.querySelector('#videos-toggle');
function updatePlaybackUI(){
  const anyPlaying=demoVideos.some(video=>!video.paused);
  playbackToggle.textContent=anyPlaying?'전체 일시정지':'전체 재생';
  playbackToggle.setAttribute('aria-pressed',String(anyPlaying));
  demoVideos.forEach(video=>{
    const card=video.closest('.response-clip');
    card.classList.toggle('is-playing',!video.paused);
    card.querySelector('.clip-state').textContent=video.paused?'일시정지':'반복 재생';
  });
}
async function startAllVideos(){
  await Promise.allSettled(demoVideos.map(video=>video.play()));
  updatePlaybackUI();
}
demoVideos.forEach(video=>{
  video.muted=true;
  video.autoplay=true;
  video.loop=true;
  video.addEventListener('play',updatePlaybackUI);
  video.addEventListener('pause',updatePlaybackUI);
});
playbackToggle.addEventListener('click',()=>{
  if(demoVideos.some(video=>!video.paused))demoVideos.forEach(video=>video.pause());
  else startAllVideos();
  updatePlaybackUI();
});
startAllVideos();
