const fallbackNormalTexts = [
  {
    category: "단문",
    text: "오늘도 꾸준히 연습하면 실력이 쌓인다.",
    desc: "짧은 문장을 정확하게 입력하는 기본 연습입니다.",
    pointReward: 10
  },
  {
    category: "단문",
    text: "천천히 정확하게 치는 것이 빠른 타자의 시작이다.",
    desc: "정확도를 높이는 단문 연습입니다.",
    pointReward: 10
  },
  {
    category: "장문",
    text: "작은 습관이 쌓이면 어느 날 손끝에서 자신감이 자라난다.",
    desc: "긴 문장을 입력하며 집중력과 정확도를 함께 연습합니다.",
    pointReward: 15
  },
  {
    category: "속담",
    text: "천 리 길도 한 걸음부터 시작된다.",
    desc: "익숙한 문장으로 리듬감 있게 타자 연습을 합니다.",
    pointReward: 10
  }
];

const fallbackDevTexts = [
  {
    category: "Ubuntu",
    text: "sudo apt update",
    desc: "Ubuntu에서 패키지 목록을 최신 상태로 갱신하는 기본 명령어입니다.",
    pointReward: 10
  },
  {
    category: "Python",
    text: "print(\"Hello, Simply Type\")",
    desc: "Python에서 화면에 문장을 출력하는 가장 기본적인 코드입니다.",
    pointReward: 10
  },
  {
    category: "JavaScript",
    text: "console.log(\"Hello, Simply Type\");",
    desc: "JavaScript에서 콘솔에 문장을 출력하는 기본 코드입니다.",
    pointReward: 10
  },
  {
    category: "HTML",
    text: "<h1>Simply Type</h1>",
    desc: "HTML에서 가장 큰 제목을 표시하는 태그입니다.",
    pointReward: 10
  },
  {
    category: "CSS",
    text: "body { background-color: #f4f7fb; }",
    desc: "CSS에서 웹페이지의 배경색을 지정하는 코드입니다.",
    pointReward: 10
  },
  {
    category: "Java",
    text: "System.out.println(\"Hello, Simply Type\");",
    desc: "Java에서 콘솔에 문장을 출력하는 기본 코드입니다.",
    pointReward: 10
  },
  {
    category: "TypeScript",
    text: "const message: string = \"Hello, Simply Type\";",
    desc: "TypeScript에서 문자열 타입 변수를 선언하는 코드입니다.",
    pointReward: 10
  }
];

let currentIndex = 0;
let startTime = null;
let currentList = [];
let currentPool = [];
let selectedCategory = null;
let practiceMode = "normal";

let completedChars = 0;
let completedSeconds = 0;

let gameState = loadGameState();

async function initPractice(type) {
  practiceMode = type;
  currentList = type === "dev" ? fallbackDevTexts : fallbackNormalTexts;

  await loadPracticeContentsFromApi(type);

  applyInitialCategoryFromUrl();
  buildCurrentPool();
  renderPracticeItem();
  renderGameStatus();

  const input = document.getElementById("typingInput");

  input.addEventListener("input", calculateStats);

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      finishCurrentTyping();
      goNextItem();
    }
  });

  document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
      selectedCategory = chip.innerText.trim();
      currentIndex = 0;
      buildCurrentPool();
      renderPracticeItem();
      input.focus();
    });
  });

  document.getElementById("nextBtn").addEventListener("click", () => {
    finishCurrentTyping();
    goNextItem();
  });

  document.getElementById("resultBtn").addEventListener("click", () => {
    finishCurrentTyping();

    const speed = document.getElementById("speed").innerText;
    const accuracy = document.getElementById("accuracy").innerText;
    const errors = document.getElementById("errors").innerText;

    location.href = "/result?speed=" + speed + "&accuracy=" + accuracy + "&errors=" + errors;
  });
}

async function loadPracticeContentsFromApi(type) {
  try {
    const response = await fetch("/api/contents");

    if (!response.ok) {
      throw new Error("API 응답 실패");
    }

    const rows = await response.json();

    const wantedType = type === "dev" ? "CODING" : "NORMAL";

    const mapped = rows
      .map(row => normalizeContentRow(row))
      .filter(item => item.contentType === wantedType)
      .filter(item => item.category && item.text);

    if (mapped.length > 0) {
      currentList = mapped;
      console.log("DB 콘텐츠 로드 성공:", mapped.length);
    }
  } catch (error) {
    console.warn("DB 콘텐츠 로드 실패, fallback 데이터 사용:", error);
  }
}

function normalizeContentRow(row) {
  return {
    contentId: row.content_id ?? row.CONTENT_ID,
    category: row.category_name ?? row.CATEGORY_NAME,
    categoryCode: row.category_code ?? row.CATEGORY_CODE,
    contentType: row.content_type ?? row.CONTENT_TYPE,
    title: row.title ?? row.TITLE,
    text: row.practice_text ?? row.PRACTICE_TEXT,
    desc: row.description ?? row.DESCRIPTION ?? "",
    difficulty: row.difficulty ?? row.DIFFICULTY ?? "BEGINNER",
    pointReward: Number(row.point_reward ?? row.POINT_REWARD ?? 10)
  };
}

function applyInitialCategoryFromUrl() {
  const params = new URLSearchParams(location.search);
  const category = params.get("category");

  if (category) {
    const found = currentList.find(item =>
      item.category.toLowerCase() === category.toLowerCase()
      || String(item.categoryCode || "").toLowerCase() === category.toLowerCase()
    );

    if (found) {
      selectedCategory = found.category;
      return;
    }
  }

  selectedCategory = currentList[0].category;
}

function buildCurrentPool() {
  currentPool = currentList.filter(item => item.category === selectedCategory);

  if (currentPool.length === 0) {
    currentPool = currentList;
  }

  if (currentIndex >= currentPool.length) {
    currentIndex = 0;
  }
}

function getCurrentItem() {
  return currentPool[currentIndex];
}

function finishCurrentTyping() {
  const input = document.getElementById("typingInput");
  const typed = input.value;

  if (typed.length === 0) {
    return;
  }

  saveCurrentTypingToAverage();
  awardPoints();
}

function saveCurrentTypingToAverage() {
  const typed = document.getElementById("typingInput").value;

  if (!startTime || typed.length === 0) {
    return;
  }

  const seconds = Math.max((new Date() - startTime) / 1000, 1);

  completedChars += typed.length;
  completedSeconds += seconds;
}

function awardPoints() {
  const item = getCurrentItem();
  const target = item.text;
  const typed = document.getElementById("typingInput").value;

  if (typed.length === 0) {
    return;
  }

  let errors = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] !== target[i]) {
      errors++;
    }
  }

  const correct = Math.max(typed.length - errors, 0);
  const accuracy = typed.length === 0 ? 100 : Math.round((correct / typed.length) * 100);

  let earned = Number(item.pointReward || 10);

  if (accuracy >= 90) {
    earned += 5;
  }

  if (typed === target) {
    earned += 20;
    gameState.perfectTotal += 1;
  }

  if (typed.length >= target.length) {
    earned += 5;
  }

  gameState.points += earned;
  gameState.completedTotal += 1;
  gameState.completedToday += 1;
  gameState.lastEarned = earned;

  saveGameState();
  renderGameStatus();
}

function goNextItem() {
  currentIndex = (currentIndex + 1) % currentPool.length;
  renderPracticeItem();

  const input = document.getElementById("typingInput");
  input.focus();
}

function renderPracticeItem() {
  const item = getCurrentItem();

  updateTargetHighlight("");

  const descText = document.getElementById("descText");
  if (descText) {
    descText.innerText = item.desc;
  }

  const typedPreview = document.getElementById("typedPreview");
  if (typedPreview) {
    typedPreview.innerText = "아직 입력하지 않았습니다.";
  }

  document.getElementById("typingInput").value = "";
  document.getElementById("accuracy").innerText = "100";
  document.getElementById("errors").innerText = "0";

  startTime = null;

  document.querySelectorAll(".chip").forEach(chip => {
    chip.classList.remove("active");

    if (chip.innerText.trim() === selectedCategory) {
      chip.classList.add("active");
    }
  });
}

function calculateStats() {
  const target = getCurrentItem().text;
  const typed = document.getElementById("typingInput").value;

  updateTargetHighlight(typed);

  const typedPreview = document.getElementById("typedPreview");
  if (typedPreview) {
    typedPreview.innerText = typed.length > 0 ? typed : "아직 입력하지 않았습니다.";
  }

  if (!startTime && typed.length > 0) {
    startTime = new Date();
  }

  let errors = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] !== target[i]) {
      errors++;
    }
  }

  const correct = Math.max(typed.length - errors, 0);
  const accuracy = typed.length === 0 ? 100 : Math.round((correct / typed.length) * 100);

  let currentSeconds = 0;

  if (startTime) {
    currentSeconds = Math.max((new Date() - startTime) / 1000, 1);
  }

  const totalChars = completedChars + typed.length;
  const totalSeconds = completedSeconds + currentSeconds;

  let averageSpeed = 0;

  if (totalSeconds > 0) {
    averageSpeed = Math.round((totalChars / totalSeconds) * 60);
  }

  document.getElementById("speed").innerText = averageSpeed;
  document.getElementById("accuracy").innerText = accuracy;
  document.getElementById("errors").innerText = errors;
}

function updateTargetHighlight(typed) {
  const targetBox = document.getElementById("targetText");
  const target = getCurrentItem().text;

  let html = "";

  for (let i = 0; i < target.length; i++) {
    const targetChar = target[i];
    const typedChar = typed[i];

    let className = "char-pending";

    if (i < typed.length) {
      className = typedChar === targetChar ? "char-correct" : "char-wrong";
    }

    if (i === typed.length) {
      className += " char-current";
    }

    html += '<span class="' + className + '">' + escapeHtml(targetChar) + '</span>';
  }

  targetBox.innerHTML = html;
}

function escapeHtml(char) {
  return String(char)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function loadGameState() {
  const today = new Date().toISOString().slice(0, 10);
  const saved = localStorage.getItem("simplyTypeGameState");

  let state = {
    points: 0,
    completedTotal: 0,
    completedToday: 0,
    perfectTotal: 0,
    lastEarned: 0,
    date: today
  };

  if (saved) {
    try {
      state = { ...state, ...JSON.parse(saved) };
    } catch (e) {
      localStorage.removeItem("simplyTypeGameState");
    }
  }

  if (state.date !== today) {
    state.completedToday = 0;
    state.lastEarned = 0;
    state.date = today;
  }

  return state;
}

function saveGameState() {
  localStorage.setItem("simplyTypeGameState", JSON.stringify(gameState));
}

function renderGameStatus() {
  const pointsEl = document.getElementById("gamePoints");
  const levelEl = document.getElementById("gameLevel");
  const progressEl = document.getElementById("missionProgress");
  const missionTextEl = document.getElementById("missionText");
  const badgeTextEl = document.getElementById("badgeText");
  const rewardMessageEl = document.getElementById("rewardMessage");

  if (!pointsEl || !levelEl) {
    return;
  }

  const level = Math.floor(gameState.points / 100) + 1;
  const missionGoal = 5;
  const missionCount = Math.min(gameState.completedToday, missionGoal);
  const progressPercent = Math.min((missionCount / missionGoal) * 100, 100);

  pointsEl.innerText = gameState.points;
  levelEl.innerText = level;

  if (progressEl) {
    progressEl.style.width = progressPercent + "%";
  }

  if (missionTextEl) {
    missionTextEl.innerText = missionCount + " / " + missionGoal + " 완료";
  }

  if (badgeTextEl) {
    if (gameState.perfectTotal >= 5) {
      badgeTextEl.innerText = "무오타 배지 획득";
    } else if (gameState.completedTotal >= 10) {
      badgeTextEl.innerText = "꾸준한 연습 배지 획득";
    } else if (gameState.completedTotal >= 1) {
      badgeTextEl.innerText = "첫 연습 배지 획득";
    } else {
      badgeTextEl.innerText = "첫 연습을 완료해보세요.";
    }
  }

  if (rewardMessageEl) {
    rewardMessageEl.innerText = gameState.lastEarned > 0
      ? "+" + gameState.lastEarned + " 포인트 획득!"
      : "";
  }
}

function initResult() {
  const params = new URLSearchParams(location.search);

  document.getElementById("resultSpeed").innerText = params.get("speed") || "0";
  document.getElementById("resultAccuracy").innerText = params.get("accuracy") || "100";
  document.getElementById("resultErrors").innerText = params.get("errors") || "0";
}
