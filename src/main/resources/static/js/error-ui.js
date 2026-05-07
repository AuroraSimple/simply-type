const errorPractices = [
  {
    difficulty: "초급",
    category: "Maven",
    errorMessage: "'mvn'은(는) 내부 또는 외부 명령, 실행할 수 있는 프로그램, 또는 배치 파일이 아닙니다.",
    meaning: "Windows가 mvn 명령어를 찾지 못했습니다.",
    cause: "Maven이 설치되어 있지 않거나 환경변수 PATH에 Maven bin 경로가 등록되지 않았습니다.",
    checkCommand: "mvn -v",
    solutionCommand: "setx PATH \"%PATH%;C:\\apache-maven\\bin\"",
    verifyCommand: "mvn -v",
    checkDescription: "Maven 명령어가 현재 터미널에서 인식되는지 확인합니다.",
    solutionDescription: "Maven bin 경로를 Windows PATH에 추가합니다. 실제 경로는 설치 위치에 맞게 수정해야 합니다.",
    verifyDescription: "새 터미널을 열고 Maven 버전이 출력되는지 다시 확인합니다.",
    pointReward: 20
  },
  {
    difficulty: "초급",
    category: "Java/JDK",
    errorMessage: "'java'은(는) 내부 또는 외부 명령, 실행할 수 있는 프로그램, 또는 배치 파일이 아닙니다.",
    meaning: "Windows가 Java 실행 명령어를 찾지 못했습니다.",
    cause: "JDK가 설치되어 있지 않거나 JAVA_HOME/PATH 설정이 누락되었습니다.",
    checkCommand: "java -version",
    solutionCommand: "setx JAVA_HOME \"C:\\Program Files\\Java\\jdk-17\"",
    verifyCommand: "where java",
    checkDescription: "Java가 현재 터미널에서 실행 가능한지 확인합니다.",
    solutionDescription: "JAVA_HOME을 JDK 설치 경로로 설정합니다. 실제 경로는 PC의 JDK 위치에 맞게 수정해야 합니다.",
    verifyDescription: "java.exe 위치가 정상적으로 잡히는지 확인합니다.",
    pointReward: 20
  },
  {
    difficulty: "초급",
    category: "CMD",
    errorMessage: "지정된 경로를 찾을 수 없습니다.",
    meaning: "입력한 폴더 경로가 존재하지 않습니다.",
    cause: "프로젝트 폴더 이름이 틀렸거나 현재 위치가 다릅니다.",
    checkCommand: "cd",
    solutionCommand: "cd C:\\Users\\사용자명\\projects\\simply-type",
    verifyCommand: "dir",
    checkDescription: "현재 CMD 위치를 확인합니다.",
    solutionDescription: "Simply Type 프로젝트 폴더로 이동합니다. 사용자명은 본인 Windows 계정명으로 바꿉니다.",
    verifyDescription: "pom.xml과 src 폴더가 보이는지 확인합니다.",
    pointReward: 15
  },
  {
    difficulty: "초급",
    category: "Spring Boot",
    errorMessage: "Port 8080 was already in use",
    meaning: "8080 포트를 이미 다른 프로그램이 사용 중입니다.",
    cause: "기존 Spring Boot 서버가 켜져 있거나 다른 프로그램이 8080 포트를 점유하고 있습니다.",
    checkCommand: "netstat -ano | findstr :8080",
    solutionCommand: "taskkill /PID PID번호 /F",
    verifyCommand: "netstat -ano | findstr :8080",
    checkDescription: "8080 포트를 사용 중인 프로세스의 PID를 확인합니다.",
    solutionDescription: "확인한 PID 번호의 프로세스를 강제 종료합니다.",
    verifyDescription: "8080 포트가 비었는지 다시 확인합니다.",
    pointReward: 25
  },
  {
    difficulty: "초급",
    category: "Windows/PowerShell",
    errorMessage: "이 시스템에서 스크립트를 실행할 수 없으므로 파일을 로드할 수 없습니다.",
    meaning: "PowerShell 실행 정책 때문에 스크립트 실행이 차단되었습니다.",
    cause: "ExecutionPolicy가 Restricted로 설정되어 있을 수 있습니다.",
    checkCommand: "Get-ExecutionPolicy",
    solutionCommand: "Set-ExecutionPolicy RemoteSigned -Scope CurrentUser",
    verifyCommand: "Get-ExecutionPolicy",
    checkDescription: "현재 PowerShell 스크립트 실행 정책을 확인합니다.",
    solutionDescription: "현재 사용자 범위에서 로컬 스크립트 실행을 허용합니다.",
    verifyDescription: "정책이 RemoteSigned로 변경되었는지 확인합니다.",
    pointReward: 20
  },
  {
    difficulty: "초급",
    category: "Git",
    errorMessage: "fatal: not a git repository",
    meaning: "현재 폴더가 Git 저장소가 아닙니다.",
    cause: ".git 폴더가 없거나 저장소 루트가 아닌 위치에서 Git 명령어를 실행했습니다.",
    checkCommand: "dir /a",
    solutionCommand: "git init",
    verifyCommand: "git status",
    checkDescription: ".git 폴더가 있는지 확인합니다.",
    solutionDescription: "현재 폴더를 Git 저장소로 초기화합니다.",
    verifyDescription: "Git 저장소 상태가 정상적으로 출력되는지 확인합니다.",
    pointReward: 20
  },

  {
    difficulty: "중급",
    category: "MariaDB/MySQL",
    errorMessage: "ERROR 1045 (28000): Access denied for user 'simplytype'@'localhost'",
    meaning: "DB 계정, 비밀번호, 권한 중 하나가 맞지 않습니다.",
    cause: "계정이 없거나 비밀번호가 틀렸거나 simply_type DB 권한이 없습니다.",
    checkCommand: "mysql -u simplytype -p simply_type",
    solutionCommand: "GRANT ALL PRIVILEGES ON simply_type.* TO 'simplytype'@'localhost';",
    verifyCommand: "mysql -u simplytype -p simply_type -e \"SHOW TABLES;\"",
    checkDescription: "simplytype 계정으로 DB 접속이 되는지 확인합니다.",
    solutionDescription: "root 계정으로 접속한 뒤 simplytype 계정에 DB 권한을 부여합니다.",
    verifyDescription: "simplytype 계정으로 테이블 목록이 조회되는지 확인합니다.",
    pointReward: 30
  },
  {
    difficulty: "중급",
    category: "MariaDB/MySQL",
    errorMessage: "ERROR 1049 (42000): Unknown database 'simply_type'",
    meaning: "simply_type 데이터베이스가 존재하지 않습니다.",
    cause: "DB 생성 SQL을 아직 적용하지 않았거나 DB 이름이 다릅니다.",
    checkCommand: "mysql -u root -p -e \"SHOW DATABASES;\"",
    solutionCommand: "CREATE DATABASE simply_type DEFAULT CHARACTER SET utf8mb4;",
    verifyCommand: "mysql -u root -p -e \"SHOW DATABASES;\"",
    checkDescription: "현재 생성된 데이터베이스 목록을 확인합니다.",
    solutionDescription: "simply_type 데이터베이스를 생성합니다.",
    verifyDescription: "simply_type이 데이터베이스 목록에 보이는지 확인합니다.",
    pointReward: 30
  },
  {
    difficulty: "중급",
    category: "Spring Boot",
    errorMessage: "Failed to configure a DataSource",
    meaning: "Spring Boot가 DB 연결 정보를 찾지 못했습니다.",
    cause: "application.properties에 datasource 설정이 없거나 의존성이 부족합니다.",
    checkCommand: "type src\\main\\resources\\application.properties",
    solutionCommand: "mvn clean package -DskipTests",
    verifyCommand: "mvn spring-boot:run",
    checkDescription: "DB 연결 설정 파일 내용을 확인합니다.",
    solutionDescription: "Maven으로 프로젝트를 다시 빌드해 의존성과 설정 오류를 확인합니다.",
    verifyDescription: "Spring Boot 서버가 정상 실행되는지 확인합니다.",
    pointReward: 30
  },
  {
    difficulty: "중급",
    category: "Maven",
    errorMessage: "Could not resolve dependencies",
    meaning: "Maven 의존성을 다운로드하거나 해석하지 못했습니다.",
    cause: "인터넷 문제, pom.xml 오류, 로컬 저장소 캐시 문제가 원인일 수 있습니다.",
    checkCommand: "mvn -v",
    solutionCommand: "mvn clean install -U",
    verifyCommand: "mvn clean package -DskipTests",
    checkDescription: "Maven과 Java 환경이 정상인지 확인합니다.",
    solutionDescription: "의존성을 강제로 업데이트하면서 다시 설치합니다.",
    verifyDescription: "프로젝트가 정상 빌드되는지 확인합니다.",
    pointReward: 30
  },
  {
    difficulty: "중급",
    category: "HTML/CSS/JavaScript",
    errorMessage: "Uncaught ReferenceError: initPractice is not defined",
    meaning: "브라우저가 initPractice 함수를 찾지 못했습니다.",
    cause: "JS 파일 경로가 틀렸거나 script 로드 전에 함수를 호출했습니다.",
    checkCommand: "dir src\\main\\resources\\static\\js",
    solutionCommand: "type src\\main\\resources\\static\\js\\typing-ui.js",
    verifyCommand: "curl http://localhost:8080/js/typing-ui.js",
    checkDescription: "typing-ui.js 파일이 실제 위치에 있는지 확인합니다.",
    solutionDescription: "JS 파일 내용에 initPractice 함수가 있는지 확인합니다.",
    verifyDescription: "브라우저에서 JS 파일이 실제로 제공되는지 확인합니다.",
    pointReward: 30
  },
  {
    difficulty: "중급",
    category: "Git",
    errorMessage: "error: failed to push some refs",
    meaning: "원격 저장소에 push하지 못했습니다.",
    cause: "원격 저장소에 내 로컬에 없는 커밋이 있거나 인증 문제가 있을 수 있습니다.",
    checkCommand: "git status",
    solutionCommand: "git pull origin main",
    verifyCommand: "git push origin main",
    checkDescription: "현재 Git 상태와 브랜치를 확인합니다.",
    solutionDescription: "원격 main 브랜치의 변경사항을 먼저 가져옵니다.",
    verifyDescription: "다시 push를 시도합니다.",
    pointReward: 30
  },

  {
    difficulty: "상급",
    category: "Spring Boot",
    errorMessage: "Communications link failure",
    meaning: "Spring Boot가 MariaDB와 통신하지 못했습니다.",
    cause: "DB 서버 중지, 포트 차단, URL 오류, 계정 오류가 원인일 수 있습니다.",
    checkCommand: "mysql -u simplytype -p simply_type",
    solutionCommand: "net start MariaDB",
    verifyCommand: "mvn spring-boot:run",
    checkDescription: "DB 계정으로 직접 접속해 MariaDB가 살아 있는지 확인합니다.",
    solutionDescription: "Windows 서비스에서 MariaDB를 시작합니다. 서비스명이 다르면 실제 서비스명으로 바꿔야 합니다.",
    verifyDescription: "Spring Boot를 다시 실행해 DB 연결이 정상인지 확인합니다.",
    pointReward: 40
  },
  {
    difficulty: "상급",
    category: "배포/AWS",
    errorMessage: "Connection timed out",
    meaning: "서버에 접속 요청을 보냈지만 응답이 없습니다.",
    cause: "서버 중지, 방화벽, 보안그룹, 포트 미개방 문제가 원인일 수 있습니다.",
    checkCommand: "ping 서버IP",
    solutionCommand: "Test-NetConnection 서버IP -Port 8080",
    verifyCommand: "curl http://서버IP:8080",
    checkDescription: "서버 IP가 네트워크에서 응답하는지 확인합니다.",
    solutionDescription: "PowerShell에서 특정 포트 접속 가능 여부를 확인합니다.",
    verifyDescription: "웹 서버 응답이 오는지 확인합니다.",
    pointReward: 40
  },
  {
    difficulty: "상급",
    category: "CMD",
    errorMessage: "Access is denied.",
    meaning: "관리자 권한이 필요한 작업을 일반 권한으로 실행했습니다.",
    cause: "서비스 제어, 시스템 폴더 수정, 포트 점유 프로세스 종료 등에 관리자 권한이 필요합니다.",
    checkCommand: "whoami",
    solutionCommand: "powershell Start-Process cmd -Verb runAs",
    verifyCommand: "net session",
    checkDescription: "현재 로그인 사용자를 확인합니다.",
    solutionDescription: "관리자 권한 CMD를 새로 실행합니다.",
    verifyDescription: "관리자 권한 여부를 확인합니다. 접근 거부가 없으면 관리자 권한입니다.",
    pointReward: 40
  },
  {
    difficulty: "상급",
    category: "HTML/CSS/JavaScript",
    errorMessage: "404 Not Found",
    meaning: "요청한 페이지나 정적 파일을 찾지 못했습니다.",
    cause: "URL, Controller 매핑, static 파일 위치, 파일명 대소문자 문제가 원인일 수 있습니다.",
    checkCommand: "curl http://localhost:8080/practice/dev",
    solutionCommand: "dir src\\main\\resources\\static",
    verifyCommand: "curl http://localhost:8080/",
    checkDescription: "해당 URL이 실제로 응답하는지 확인합니다.",
    solutionDescription: "정적 파일이 Spring Boot static 폴더 안에 있는지 확인합니다.",
    verifyDescription: "메인 페이지가 정상 응답하는지 확인합니다.",
    pointReward: 40
  }
];

let currentErrors = [];
let currentIndex = 0;
let selectedDifficulty = "초급";
let selectedCategory = "전체";
let currentStage = 0;

let startTime = null;
let completedChars = 0;
let completedSeconds = 0;
let currentErrorTotal = 0;

let gameState = loadGameState();

const stages = [
  {
    key: "checkCommand",
    title: "1단계: 확인 명령어",
    descriptionKey: "checkDescription"
  },
  {
    key: "solutionCommand",
    title: "2단계: 해결 명령어",
    descriptionKey: "solutionDescription"
  },
  {
    key: "verifyCommand",
    title: "3단계: 재확인 명령어",
    descriptionKey: "verifyDescription"
  }
];

function initErrorPractice() {
  bindFilters();
  applyFilters();
  renderErrorItem();
  renderGameStatus();

  const input = document.getElementById("typingInput");

  input.addEventListener("input", calculateStats);

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      goNextStage();
    }
  });

  document.getElementById("nextStageBtn").addEventListener("click", goNextStage);

  document.getElementById("nextErrorBtn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % currentErrors.length;
    currentStage = 0;
    currentErrorTotal = 0;
    renderErrorItem();
    input.focus();
  });

  document.getElementById("resultBtn").addEventListener("click", () => {
    const speed = document.getElementById("speed").innerText;
    const accuracy = document.getElementById("accuracy").innerText;
    const errors = document.getElementById("errors").innerText;

    location.href = "/result?speed=" + speed + "&accuracy=" + accuracy + "&errors=" + errors;
  });
}

function bindFilters() {
  document.querySelectorAll("#difficultyChips .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      selectedDifficulty = chip.innerText.trim();
      setActiveChip("#difficultyChips", selectedDifficulty);
      currentIndex = 0;
      currentStage = 0;
      applyFilters();
      renderErrorItem();
    });
  });

  document.querySelectorAll("#categoryChips .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      selectedCategory = chip.innerText.trim();
      setActiveChip("#categoryChips", selectedCategory);
      currentIndex = 0;
      currentStage = 0;
      applyFilters();
      renderErrorItem();
    });
  });
}

function setActiveChip(selector, value) {
  document.querySelectorAll(selector + " .chip").forEach(chip => {
    chip.classList.toggle("active", chip.innerText.trim() === value);
  });
}

function applyFilters() {
  currentErrors = errorPractices.filter(item => {
    const difficultyMatched = item.difficulty === selectedDifficulty;
    const categoryMatched = selectedCategory === "전체" || item.category === selectedCategory;
    return difficultyMatched && categoryMatched;
  });

  if (currentErrors.length === 0) {
    currentErrors = errorPractices.filter(item => item.difficulty === selectedDifficulty);
  }

  if (currentErrors.length === 0) {
    currentErrors = errorPractices;
  }
}

function getCurrentError() {
  return currentErrors[currentIndex];
}

function getCurrentStageInfo() {
  return stages[currentStage];
}

function getCurrentTarget() {
  const item = getCurrentError();
  const stage = getCurrentStageInfo();
  return item[stage.key] || "";
}

function getCurrentDescription() {
  const item = getCurrentError();
  const stage = getCurrentStageInfo();
  return item[stage.descriptionKey] || "";
}

function renderErrorItem() {
  const item = getCurrentError();

  document.getElementById("difficultyBadge").innerText = item.difficulty + " · " + item.category;
  document.getElementById("errorMessage").innerText = item.errorMessage;
  document.getElementById("errorMeaning").innerText = item.meaning;
  document.getElementById("errorCause").innerText = item.cause;

  renderStage();

  document.getElementById("typingInput").value = "";
  document.getElementById("speed").innerText = "0";
  document.getElementById("accuracy").innerText = "100";
  document.getElementById("errors").innerText = "0";

  startTime = null;
}

function renderStage() {
  const stage = getCurrentStageInfo();

  document.getElementById("stageText").innerText = stage.title;
  document.getElementById("targetTitle").innerText = "따라 칠 명령어";
  document.getElementById("commandDescription").innerText = getCurrentDescription();

  updateTargetHighlight("");
}

function calculateStats() {
  const target = getCurrentTarget();
  const typed = document.getElementById("typingInput").value;

  updateTargetHighlight(typed);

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
  const averageSpeed = totalSeconds > 0 ? Math.round((totalChars / totalSeconds) * 60) : 0;

  document.getElementById("speed").innerText = averageSpeed;
  document.getElementById("accuracy").innerText = accuracy;
  document.getElementById("errors").innerText = errors;
}

function goNextStage() {
  const typed = document.getElementById("typingInput").value;

  if (typed.length > 0) {
    saveStageTyping();
  }

  if (currentStage < stages.length - 1) {
    currentStage += 1;
    document.getElementById("typingInput").value = "";
    startTime = null;
    renderStage();
    document.getElementById("typingInput").focus();
    return;
  }

  awardErrorPoints();

  currentIndex = (currentIndex + 1) % currentErrors.length;
  currentStage = 0;
  currentErrorTotal = 0;
  document.getElementById("typingInput").value = "";
  startTime = null;
  renderErrorItem();
  document.getElementById("typingInput").focus();
}

function saveStageTyping() {
  const typed = document.getElementById("typingInput").value;

  if (startTime) {
    const seconds = Math.max((new Date() - startTime) / 1000, 1);
    completedChars += typed.length;
    completedSeconds += seconds;
  }

  currentErrorTotal += typed.length;
}

function awardErrorPoints() {
  const item = getCurrentError();
  const base = item.pointReward || 20;

  gameState.points += base;
  gameState.completedTotal += 1;
  gameState.completedToday += 1;
  gameState.lastEarned = base;

  saveGameState();
  renderGameStatus();
}

function updateTargetHighlight(typed) {
  const target = getCurrentTarget();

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

  document.getElementById("targetCommand").innerHTML = html;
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
  const level = Math.floor(gameState.points / 100) + 1;
  const missionGoal = 5;
  const missionCount = Math.min(gameState.completedToday, missionGoal);
  const progressPercent = Math.min((missionCount / missionGoal) * 100, 100);

  document.getElementById("gamePoints").innerText = gameState.points;
  document.getElementById("gameLevel").innerText = level;
  document.getElementById("missionProgress").style.width = progressPercent + "%";
  document.getElementById("missionText").innerText = missionCount + " / " + missionGoal + " 완료";

  if (gameState.completedTotal >= 10) {
    document.getElementById("badgeText").innerText = "에러 해결 훈련생 배지 획득";
  } else if (gameState.completedTotal >= 1) {
    document.getElementById("badgeText").innerText = "첫 에러 해결 배지 획득";
  } else {
    document.getElementById("badgeText").innerText = "첫 에러를 해결해보세요.";
  }

  document.getElementById("rewardMessage").innerText = gameState.lastEarned > 0
    ? "+" + gameState.lastEarned + " 포인트 획득!"
    : "";
}
