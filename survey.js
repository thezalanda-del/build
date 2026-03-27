// ===========================
// 설문 문항 정의
// ===========================
const questions = [
  {
    id: 'household',
    number: 1,
    text: '가구 구성이 어떻게 되세요?',
    hint: '가장 잘 맞는 항목을 선택해 주세요.',
    type: 'single',
    cols: 2,
    options: [
      { value: '1', label: '1인 가구', icon: '🧍', sub: '혼자 사는 분' },
      { value: '2', label: '2인 가구', icon: '👫', sub: '커플·신혼부부' },
      { value: 'family', label: '3~4인 가구', icon: '👨‍👩‍👦', sub: '일반 가족' },
      { value: 'large', label: '5인 이상', icon: '👨‍👩‍👧‍👦', sub: '대가족' },
    ],
  },
  {
    id: 'space',
    number: 2,
    text: '주거 공간은 어느 정도인가요?',
    hint: '공간 크기에 맞는 제품을 추천해 드릴게요.',
    type: 'single',
    cols: 2,
    options: [
      { value: 'small', label: '20평 미만', icon: '🏠', sub: '원룸·오피스텔' },
      { value: 'mid', label: '20~30평', icon: '🏡', sub: '중소형 아파트' },
      { value: 'large', label: '30~40평', icon: '🏘️', sub: '중형 아파트' },
      { value: 'xlarge', label: '40평 이상', icon: '🏰', sub: '대형 주택' },
    ],
  },
  {
    id: 'concern',
    number: 3,
    text: '가장 신경 쓰이는 환경 문제는 무엇인가요?',
    hint: '복수 선택 가능합니다.',
    type: 'multi',
    cols: 2,
    options: [
      { value: 'water', label: '수질·음수', icon: '💧', sub: '깨끗한 물이 걱정' },
      { value: 'air', label: '공기 질·먼지', icon: '🌬️', sub: '미세먼지·황사' },
      { value: 'hygiene', label: '위생·세균', icon: '🦠', sub: '바이러스·냄새' },
      { value: 'temp', label: '온도·냉난방', icon: '🌡️', sub: '여름·겨울 냉난방' },
      { value: 'skin', label: '피부 건강', icon: '💆', sub: '건조함·아토피' },
      { value: 'mattress', label: '숙면·피로', icon: '😴', sub: '수면의 질 개선' },
    ],
  },
  {
    id: 'priority',
    number: 4,
    text: '제품을 고를 때 가장 중요하게 여기는 것은?',
    hint: '한 가지를 선택해 주세요.',
    type: 'single',
    cols: 2,
    options: [
      { value: 'price', label: '합리적인 가격', icon: '💰', sub: '월 렌탈료 절감' },
      { value: 'perf', label: '뛰어난 성능', icon: '⚡', sub: '최고의 정수·정화 능력' },
      { value: 'design', label: '세련된 디자인', icon: '🎨', sub: '인테리어 조화' },
      { value: 'manage', label: '간편한 관리', icon: '🔧', sub: '케어 서비스 편의' },
    ],
  },
  {
    id: 'budget',
    number: 5,
    text: '월 렌탈료 예산은 얼마나 생각하고 계세요?',
    hint: '제품 1대 기준입니다.',
    type: 'single',
    cols: 2,
    options: [
      { value: 'low', label: '3만원 미만', icon: '🟢', sub: '경제적 선택' },
      { value: 'mid', label: '3~5만원', icon: '🟡', sub: '가성비 우수' },
      { value: 'high', label: '5~8만원', icon: '🟠', sub: '프리미엄 라인' },
      { value: 'vhigh', label: '8만원 이상', icon: '🔴', sub: '최고급 제품' },
    ],
  },
  {
    id: 'age',
    number: 6,
    text: '가족 중 특별히 배려할 구성원이 있나요?',
    hint: '복수 선택 가능합니다.',
    type: 'multi',
    cols: 2,
    options: [
      { value: 'baby', label: '영유아·아이', icon: '👶', sub: '0~12세' },
      { value: 'senior', label: '어르신', icon: '👴', sub: '65세 이상' },
      { value: 'pet', label: '반려동물', icon: '🐾', sub: '강아지·고양이 등' },
      { value: 'none', label: '해당 없음', icon: '✅', sub: '모두 성인' },
    ],
  },
];

// ===========================
// 코웨이 렌탈 제품 데이터
// ===========================
const products = [
  {
    id: 'water_direct',
    category: '정수기',
    name: '코웨이 직수 정수기',
    model: 'CHP-7210N',
    emoji: '💧',
    desc: '탱크 없는 직수 방식으로 항상 신선한 물을. 냉·온·정수 3가지 온도 제공.',
    price: '25,900',
    tags: [
      { label: '직수형', type: 'blue' },
      { label: '냉온정수', type: 'green' },
      { label: '살균세척', type: 'orange' },
    ],
    match: { concern: ['water'], priority: ['price', 'manage'], household: ['1', '2'], budget: ['low', 'mid'] },
    score_rules: [
      { key: 'concern', values: ['water'], pts: 30 },
      { key: 'budget', values: ['low', 'mid'], pts: 20 },
      { key: 'household', values: ['1', '2'], pts: 10 },
      { key: 'priority', values: ['price', 'manage'], pts: 15 },
    ],
  },
  {
    id: 'water_premium',
    category: '정수기',
    name: '코웨이 아이콘 정수기',
    model: 'CHPI-6500L',
    emoji: '🚿',
    desc: '12단계 필터 정수로 99.99% 유해물질 제거. 슬림한 디자인으로 주방 어디에나.',
    price: '32,900',
    tags: [
      { label: '고성능 필터', type: 'blue' },
      { label: '세련된 디자인', type: 'green' },
      { label: '아기 안심', type: 'orange' },
    ],
    score_rules: [
      { key: 'concern', values: ['water', 'hygiene'], pts: 30 },
      { key: 'budget', values: ['mid', 'high'], pts: 20 },
      { key: 'age', values: ['baby'], pts: 20 },
      { key: 'priority', values: ['perf', 'design'], pts: 15 },
    ],
  },
  {
    id: 'air_basic',
    category: '공기청정기',
    name: '코웨이 에어메가 150',
    model: 'AP-1019C',
    emoji: '🌬️',
    desc: '15평형 공간에 최적화. 미세먼지·바이러스·냄새를 4단계로 제거.',
    price: '19,900',
    tags: [
      { label: '15평형', type: 'blue' },
      { label: '바이러스 99.99%', type: 'green' },
      { label: '경제형', type: 'orange' },
    ],
    score_rules: [
      { key: 'concern', values: ['air', 'hygiene'], pts: 30 },
      { key: 'space', values: ['small', 'mid'], pts: 20 },
      { key: 'budget', values: ['low', 'mid'], pts: 20 },
      { key: 'priority', values: ['price'], pts: 15 },
    ],
  },
  {
    id: 'air_large',
    category: '공기청정기',
    name: '코웨이 에어메가 400S',
    model: 'AP-2019F',
    emoji: '💨',
    desc: '60평형 듀얼 흡입 방식. 스마트폰 연동으로 어디서든 원격 제어 가능.',
    price: '44,900',
    tags: [
      { label: '60평형', type: 'blue' },
      { label: '스마트 연동', type: 'green' },
      { label: '듀얼 흡입', type: 'orange' },
    ],
    score_rules: [
      { key: 'concern', values: ['air', 'hygiene'], pts: 30 },
      { key: 'space', values: ['large', 'xlarge'], pts: 25 },
      { key: 'household', values: ['family', 'large'], pts: 15 },
      { key: 'priority', values: ['perf', 'design'], pts: 15 },
      { key: 'budget', values: ['high', 'vhigh'], pts: 15 },
    ],
  },
  {
    id: 'air_pet',
    category: '공기청정기',
    name: '코웨이 에어메가 펫 공기청정기',
    model: 'AP-2020E',
    emoji: '🐾',
    desc: '펫 전용 탈취 필터 탑재. 반려동물 털·냄새를 집중 제거.',
    price: '38,900',
    tags: [
      { label: '반려동물 특화', type: 'blue' },
      { label: '탈취 필터', type: 'green' },
      { label: '30평형', type: 'orange' },
    ],
    score_rules: [
      { key: 'age', values: ['pet'], pts: 40 },
      { key: 'concern', values: ['air', 'hygiene'], pts: 25 },
      { key: 'budget', values: ['mid', 'high'], pts: 15 },
    ],
  },
  {
    id: 'bidet',
    category: '비데',
    name: '코웨이 노블 비데',
    model: 'BA-13AT',
    emoji: '🚽',
    desc: '위생 세척·탈취·항균 시트 탑재. 절전 모드로 전기료 걱정 없이 사용.',
    price: '14,900',
    tags: [
      { label: '항균 시트', type: 'blue' },
      { label: '절전 모드', type: 'green' },
      { label: '자동 탈취', type: 'orange' },
    ],
    score_rules: [
      { key: 'concern', values: ['hygiene'], pts: 35 },
      { key: 'budget', values: ['low', 'mid'], pts: 25 },
      { key: 'priority', values: ['price', 'manage'], pts: 20 },
      { key: 'age', values: ['senior', 'baby'], pts: 15 },
    ],
  },
  {
    id: 'mattress',
    category: '매트리스',
    name: '코웨이 닥터매트리스',
    model: 'FMR-100E',
    emoji: '🛏️',
    desc: '웨어러블 센서로 수면 분석. 체압 분산 최적화로 허리·관절 통증 개선.',
    price: '59,900',
    tags: [
      { label: '수면 분석', type: 'blue' },
      { label: '체압 분산', type: 'green' },
      { label: '항균 관리', type: 'orange' },
    ],
    score_rules: [
      { key: 'concern', values: ['mattress', 'skin'], pts: 35 },
      { key: 'age', values: ['senior', 'baby'], pts: 20 },
      { key: 'budget', values: ['high', 'vhigh'], pts: 20 },
      { key: 'priority', values: ['perf', 'manage'], pts: 15 },
    ],
  },
  {
    id: 'humidifier',
    category: '가습청정기',
    name: '코웨이 가습 공기청정기',
    model: 'APH-1514G',
    emoji: '💦',
    desc: '공기 청정과 가습을 동시에. 건조한 계절 피부 보습과 호흡기 건강 케어.',
    price: '29,900',
    tags: [
      { label: '가습+청정', type: 'blue' },
      { label: '피부 보습', type: 'green' },
      { label: '자동 습도', type: 'orange' },
    ],
    score_rules: [
      { key: 'concern', values: ['skin', 'air'], pts: 35 },
      { key: 'age', values: ['baby', 'senior'], pts: 20 },
      { key: 'budget', values: ['low', 'mid'], pts: 15 },
      { key: 'priority', values: ['perf', 'price'], pts: 10 },
    ],
  },
  {
    id: 'aircon',
    category: '에어컨',
    name: '코웨이 아이콘 에어 에어컨',
    model: 'ACQE-106A',
    emoji: '❄️',
    desc: '냉·난방 동시 지원 인버터 에어컨. 청정 기능 내장으로 냉방 중에도 깨끗한 공기.',
    price: '79,900',
    tags: [
      { label: '냉·난방', type: 'blue' },
      { label: '공기청정 내장', type: 'green' },
      { label: '인버터', type: 'orange' },
    ],
    score_rules: [
      { key: 'concern', values: ['temp', 'air'], pts: 35 },
      { key: 'space', values: ['mid', 'large', 'xlarge'], pts: 20 },
      { key: 'budget', values: ['high', 'vhigh'], pts: 25 },
      { key: 'household', values: ['family', 'large'], pts: 15 },
    ],
  },
  {
    id: 'water_office',
    category: '정수기',
    name: '코웨이 스탠드형 냉온정수기',
    model: 'CHP-3400L',
    emoji: '🧊',
    desc: '스탠드 타입 대용량 냉온정수기. 온 가족이 함께 쓰기 좋은 대용량.',
    price: '39,900',
    tags: [
      { label: '스탠드형', type: 'blue' },
      { label: '대용량', type: 'green' },
      { label: '냉온정수', type: 'orange' },
    ],
    score_rules: [
      { key: 'concern', values: ['water'], pts: 25 },
      { key: 'household', values: ['family', 'large'], pts: 25 },
      { key: 'budget', values: ['mid', 'high'], pts: 15 },
      { key: 'space', values: ['large', 'xlarge'], pts: 15 },
    ],
  },
];

// ===========================
// 상태 관리
// ===========================
let currentQ = 0;
const answers = {}; // { questionId: value | value[] }

// ===========================
// 화면 전환
// ===========================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startSurvey() {
  currentQ = 0;
  Object.keys(answers).forEach(k => delete answers[k]);
  showScreen('screen-survey');
  renderQuestion();
}

function resetSurvey() {
  showScreen('screen-start');
}

// ===========================
// 설문 렌더링
// ===========================
function renderQuestion() {
  const q = questions[currentQ];
  const total = questions.length;
  const pct = ((currentQ) / total) * 100;

  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-label').textContent = `${currentQ + 1} / ${total}`;

  const selected = answers[q.id] || (q.type === 'multi' ? [] : null);

  let optionsHtml = `<div class="options-grid cols-${q.cols === 2 ? '2' : '1'}">`;
  q.options.forEach(opt => {
    const isSelected = q.type === 'multi'
      ? selected.includes(opt.value)
      : selected === opt.value;
    optionsHtml += `
      <button class="option-btn ${isSelected ? 'selected' : ''}" onclick="selectOption('${q.id}', '${opt.value}', '${q.type}', this)">
        <span class="option-icon">${opt.icon}</span>
        <span class="option-content">
          <span class="option-label">${opt.label}</span>
          <span class="option-sub">${opt.sub}</span>
        </span>
        <span class="option-check">${isSelected ? '✓' : ''}</span>
      </button>`;
  });
  optionsHtml += '</div>';

  document.getElementById('question-area').innerHTML = `
    <div class="question-card">
      <span class="question-number">Q${q.number}</span>
      <p class="question-text">${q.text}</p>
      ${q.type === 'multi' ? '<p class="multi-hint">✔ 복수 선택 가능</p>' : `<p class="question-hint">${q.hint}</p>`}
      ${optionsHtml}
    </div>`;

  document.getElementById('btn-back').disabled = currentQ === 0;
  updateNextBtn();
}

function selectOption(qId, value, type, btn) {
  if (type === 'single') {
    answers[qId] = value;
    // 단일 선택은 자동으로 다음 문항
    setTimeout(() => nextQuestion(), 300);
  } else {
    if (!answers[qId]) answers[qId] = [];
    const arr = answers[qId];
    const idx = arr.indexOf(value);
    if (value === 'none') {
      // '해당 없음' 선택 시 다른 것 해제
      answers[qId] = arr.includes('none') ? [] : ['none'];
    } else {
      // 다른 값 선택 시 'none' 해제
      const noneIdx = arr.indexOf('none');
      if (noneIdx !== -1) arr.splice(noneIdx, 1);
      if (idx === -1) arr.push(value); else arr.splice(idx, 1);
    }
  }
  renderQuestion();
  updateNextBtn();
}

function updateNextBtn() {
  const q = questions[currentQ];
  const ans = answers[q.id];
  const hasAnswer = q.type === 'multi'
    ? (Array.isArray(ans) && ans.length > 0)
    : !!ans;

  const btnNext = document.getElementById('btn-next');
  btnNext.disabled = !hasAnswer;
  btnNext.textContent = currentQ === questions.length - 1 ? '결과 보기 ✨' : '다음 →';
}

function nextQuestion() {
  const q = questions[currentQ];
  const ans = answers[q.id];
  const hasAnswer = q.type === 'multi'
    ? (Array.isArray(ans) && ans.length > 0)
    : !!ans;
  if (!hasAnswer) return;

  if (currentQ < questions.length - 1) {
    currentQ++;
    renderQuestion();
  } else {
    showResults();
  }
}

function prevQuestion() {
  if (currentQ > 0) {
    currentQ--;
    renderQuestion();
  }
}

// ===========================
// 결과 계산 & 렌더링
// ===========================
function calcScores() {
  return products.map(p => {
    let score = 0;
    p.score_rules.forEach(rule => {
      const ans = answers[rule.key];
      if (!ans) return;
      const ansArr = Array.isArray(ans) ? ans : [ans];
      if (ansArr.some(a => rule.values.includes(a))) {
        score += rule.pts;
      }
    });
    return { ...p, score };
  }).sort((a, b) => b.score - a.score);
}

function showResults() {
  const scored = calcScores();
  const top = scored.slice(0, 3).filter(p => p.score > 0);

  // 점수 0점이면 기본 추천 (정수기+공기청정기)
  const displayList = top.length >= 2 ? top : scored.slice(0, 3);

  // 결과 문구
  const concernLabels = {
    water: '수질', air: '공기', hygiene: '위생', temp: '냉난방', skin: '피부', mattress: '숙면',
  };
  const userConcerns = (answers['concern'] || []).map(c => concernLabels[c]).filter(Boolean);
  const descText = userConcerns.length
    ? `<strong>${userConcerns.join(', ')}</strong> 을(를) 중점으로 분석한 맞춤 추천이에요.`
    : '응답 내용을 바탕으로 최적의 제품을 선정했어요.';

  document.getElementById('result-desc').innerHTML = descText;

  const listEl = document.getElementById('product-list');
  listEl.innerHTML = displayList.map((p, i) => {
    const isTop = i === 0;
    const reason = getReasonText(p);
    return `
      <div class="product-card ${isTop ? 'top-pick' : ''}" style="animation-delay:${i * 0.1}s">
        <div class="card-badge">
          ${isTop ? '<span class="badge-top">🏆 Best Pick</span>' : `<span class="badge-top" style="background:#7B93B8">${i + 1}위 추천</span>`}
          <span class="badge-category">${p.category}</span>
        </div>
        <div class="card-body">
          <div class="card-emoji">${p.emoji}</div>
          <div class="card-info">
            <p class="card-name">${p.name}</p>
            <p class="card-model">${p.model}</p>
            <p class="card-desc">${p.desc}</p>
            <div class="card-tags">
              ${p.tags.map(t => `<span class="tag ${t.type}">${t.label}</span>`).join('')}
            </div>
          </div>
        </div>
        <div class="card-reason">💡 ${reason}</div>
        <div class="card-footer">
          <div class="card-price">
            <span class="price-label">월 렌탈료</span>
            <span class="price-amount">₩${p.price}<span class="price-unit">/월~</span></span>
          </div>
          <a href="https://www.coway.co.kr" target="_blank" class="card-cta">자세히 보기</a>
        </div>
      </div>`;
  }).join('');

  showScreen('screen-result');
  document.getElementById('progress-bar').style.width = '100%';
}

function getReasonText(p) {
  const reasonMap = {
    water_direct: '직수 방식으로 항상 신선한 물을 공급받을 수 있어요.',
    water_premium: '고성능 필터로 아이와 어른 모두 안심하고 마실 수 있어요.',
    water_office: '대가족에게 알맞은 대용량 냉온정수기예요.',
    air_basic: '합리적인 가격으로 실내 공기를 깨끗하게 유지해요.',
    air_large: '넓은 공간도 빠르게 정화하는 강력한 성능이에요.',
    air_pet: '반려동물 털과 냄새 제거에 최적화된 제품이에요.',
    bidet: '항균 기능으로 위생적인 화장실 환경을 만들어줘요.',
    mattress: '수면 데이터 분석으로 숙면을 도와줘요.',
    humidifier: '건조한 계절 피부 보습과 호흡기 케어에 좋아요.',
    aircon: '냉·난방과 공기청정을 한 번에 해결할 수 있어요.',
  };
  return reasonMap[p.id] || '응답 내용에 가장 잘 맞는 제품이에요.';
}

// ===========================
// 초기화
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  updateNextBtn();
});
