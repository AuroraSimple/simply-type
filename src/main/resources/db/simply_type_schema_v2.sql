CREATE DATABASE IF NOT EXISTS simply_type
DEFAULT CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE simply_type;

DROP TABLE IF EXISTS user_badge;
DROP TABLE IF EXISTS practice_result;
DROP TABLE IF EXISTS practice_content;
DROP TABLE IF EXISTS badge;
DROP TABLE IF EXISTS daily_mission;
DROP TABLE IF EXISTS world_place;
DROP TABLE IF EXISTS ad_setting;
DROP TABLE IF EXISTS game_profile;
DROP TABLE IF EXISTS typing_category;

CREATE TABLE typing_category (
    category_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    category_code VARCHAR(50) NOT NULL UNIQUE,
    category_name VARCHAR(100) NOT NULL,
    category_type VARCHAR(30) NOT NULL,
    description VARCHAR(255),
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE practice_content (
    content_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    category_id BIGINT NOT NULL,
    content_type VARCHAR(30) NOT NULL,
    title VARCHAR(100),
    practice_text TEXT NOT NULL,
    description TEXT,
    difficulty VARCHAR(20) DEFAULT 'BEGINNER',
    point_reward INT DEFAULT 10,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_practice_content_category
        FOREIGN KEY (category_id)
        REFERENCES typing_category(category_id)
);

CREATE TABLE game_profile (
    profile_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    guest_id VARCHAR(100),
    nickname VARCHAR(100) DEFAULT '타이핑 수련생',
    points INT DEFAULT 0,
    level INT DEFAULT 1,
    completed_total INT DEFAULT 0,
    completed_today INT DEFAULT 0,
    perfect_total INT DEFAULT 0,
    last_play_date DATE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE practice_result (
    result_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    profile_id BIGINT,
    practice_type VARCHAR(30) NOT NULL,
    category_id BIGINT,
    content_id BIGINT,
    speed_cpm INT NOT NULL,
    accuracy_rate DECIMAL(5,2) NOT NULL,
    error_count INT NOT NULL,
    elapsed_seconds INT NOT NULL,
    typed_text TEXT,
    earned_points INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_practice_result_profile
        FOREIGN KEY (profile_id)
        REFERENCES game_profile(profile_id),

    CONSTRAINT fk_practice_result_category
        FOREIGN KEY (category_id)
        REFERENCES typing_category(category_id),

    CONSTRAINT fk_practice_result_content
        FOREIGN KEY (content_id)
        REFERENCES practice_content(content_id)
);

CREATE TABLE badge (
    badge_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    badge_code VARCHAR(50) NOT NULL UNIQUE,
    badge_name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    condition_type VARCHAR(50),
    condition_value INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_badge (
    user_badge_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    profile_id BIGINT NOT NULL,
    badge_id BIGINT NOT NULL,
    earned_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_user_badge_profile
        FOREIGN KEY (profile_id)
        REFERENCES game_profile(profile_id),

    CONSTRAINT fk_user_badge_badge
        FOREIGN KEY (badge_id)
        REFERENCES badge(badge_id)
);

CREATE TABLE daily_mission (
    mission_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    mission_code VARCHAR(50) NOT NULL UNIQUE,
    mission_name VARCHAR(100) NOT NULL,
    description VARCHAR(255),
    goal_count INT NOT NULL,
    reward_points INT DEFAULT 100,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE world_place (
    place_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    place_code VARCHAR(50) NOT NULL UNIQUE,
    place_name VARCHAR(100) NOT NULL,
    category_id BIGINT,
    description VARCHAR(255),
    unlock_level INT DEFAULT 1,
    icon VARCHAR(20),
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_world_place_category
        FOREIGN KEY (category_id)
        REFERENCES typing_category(category_id)
);

CREATE TABLE ad_setting (
    ad_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    ad_position VARCHAR(100) NOT NULL,
    ad_name VARCHAR(100),
    ad_code TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO typing_category
(category_code, category_name, category_type, description, sort_order)
VALUES
('NORMAL_SHORT', '단문', 'NORMAL', '짧은 일반 문장 타자연습', 1),
('NORMAL_LONG', '장문', 'NORMAL', '긴 일반 문장 타자연습', 2),
('NORMAL_PROVERB', '속담', 'NORMAL', '속담과 짧은 문구 타자연습', 3),

('UBUNTU', 'Ubuntu', 'CODING', 'Ubuntu 기본 명령어 연습', 10),
('PYTHON', 'Python', 'CODING', 'Python 기초 코드 타자연습', 11),
('JAVASCRIPT', 'JavaScript', 'CODING', 'JavaScript 기초 코드 타자연습', 12),
('HTML', 'HTML', 'CODING', 'HTML 태그 타자연습', 13),
('CSS', 'CSS', 'CODING', 'CSS 스타일 코드 타자연습', 14),
('JAVA', 'Java', 'CODING', 'Java 기초 코드 타자연습', 15),
('TYPESCRIPT', 'TypeScript', 'CODING', 'TypeScript 기초 코드 타자연습', 16);

INSERT INTO practice_content
(category_id, content_type, title, practice_text, description, difficulty, point_reward)
VALUES
(1, 'NORMAL', '단문 1', '오늘도 꾸준히 연습하면 실력이 쌓인다.', '짧은 문장을 정확하게 입력하는 기본 연습입니다.', 'BEGINNER', 10),
(1, 'NORMAL', '단문 2', '천천히 정확하게 치는 것이 빠른 타자의 시작이다.', '정확도를 높이는 단문 연습입니다.', 'BEGINNER', 10),
(1, 'NORMAL', '단문 3', '작은 반복이 큰 실력을 만든다.', '짧고 간단한 문장으로 리듬을 익힙니다.', 'BEGINNER', 10),

(2, 'NORMAL', '장문 1', '작은 습관이 쌓이면 어느 날 손끝에서 자신감이 자라난다.', '긴 문장을 입력하며 집중력과 정확도를 함께 연습합니다.', 'BEGINNER', 15),
(2, 'NORMAL', '장문 2', '매일 조금씩 연습한 사람은 어느 순간 긴 문장도 자연스럽게 입력할 수 있다.', '호흡이 긴 문장으로 타자 흐름을 연습합니다.', 'BEGINNER', 15),

(3, 'NORMAL', '속담 1', '천 리 길도 한 걸음부터 시작된다.', '익숙한 문장으로 리듬감 있게 타자 연습을 합니다.', 'BEGINNER', 10),
(3, 'NORMAL', '속담 2', '가는 말이 고와야 오는 말이 곱다.', '속담 문장으로 정확도를 연습합니다.', 'BEGINNER', 10),

(4, 'CODING', 'Ubuntu 패키지 갱신', 'sudo apt update', 'Ubuntu에서 패키지 목록을 최신 상태로 갱신하는 기본 명령어입니다.', 'BEGINNER', 10),
(4, 'CODING', 'Ubuntu 현재 경로', 'pwd', '현재 터미널이 위치한 폴더 경로를 확인하는 명령어입니다.', 'BEGINNER', 10),
(4, 'CODING', 'Ubuntu 파일 목록', 'ls -al', '현재 폴더의 파일과 권한 정보를 자세히 확인하는 명령어입니다.', 'BEGINNER', 10),

(5, 'CODING', 'Python 출력', 'print("Hello, Simply Type")', 'Python에서 화면에 문장을 출력하는 가장 기본적인 코드입니다.', 'BEGINNER', 10),
(5, 'CODING', 'Python 변수', 'name = "Ellie"', 'Python에서 문자열 값을 변수에 저장하는 코드입니다.', 'BEGINNER', 10),
(5, 'CODING', 'Python 반복문', 'for i in range(5):', 'Python에서 0부터 4까지 반복을 시작하는 코드입니다.', 'BEGINNER', 10),

(6, 'CODING', 'JavaScript 출력', 'console.log("Hello, Simply Type");', 'JavaScript에서 콘솔에 문장을 출력하는 기본 코드입니다.', 'BEGINNER', 10),
(6, 'CODING', 'JavaScript 상수', 'const score = 100;', 'JavaScript에서 변경하지 않을 값을 상수로 선언하는 코드입니다.', 'BEGINNER', 10),
(6, 'CODING', 'JavaScript 선택자', 'document.querySelector(".btn");', 'JavaScript에서 CSS 선택자로 HTML 요소를 찾는 코드입니다.', 'BEGINNER', 10),

(7, 'CODING', 'HTML 제목', '<h1>Simply Type</h1>', 'HTML에서 가장 큰 제목을 표시하는 태그입니다.', 'BEGINNER', 10),
(7, 'CODING', 'HTML 버튼', '<button>Start</button>', 'HTML에서 버튼을 만드는 기본 태그입니다.', 'BEGINNER', 10),
(7, 'CODING', 'HTML 입력창', '<input type="text" placeholder="입력하세요">', 'HTML에서 텍스트 입력창을 만드는 코드입니다.', 'BEGINNER', 10),

(8, 'CODING', 'CSS 배경색', 'body { background-color: #f4f7fb; }', 'CSS에서 웹페이지의 배경색을 지정하는 코드입니다.', 'BEGINNER', 10),
(8, 'CODING', 'CSS 카드', '.card { border-radius: 20px; }', 'CSS에서 카드 모서리를 둥글게 만드는 코드입니다.', 'BEGINNER', 10),
(8, 'CODING', 'CSS Flexbox', 'display: flex;', 'CSS에서 요소들을 유연하게 배치하는 Flexbox 속성입니다.', 'BEGINNER', 10),

(9, 'CODING', 'Java 출력', 'System.out.println("Hello, Simply Type");', 'Java에서 콘솔에 문장을 출력하는 기본 코드입니다.', 'BEGINNER', 10),
(9, 'CODING', 'Java 문자열', 'String name = "Simply Type";', 'Java에서 문자열 변수를 선언하는 코드입니다.', 'BEGINNER', 10),
(9, 'CODING', 'Java 클래스', 'public class Main { }', 'Java에서 클래스를 선언하는 기본 구조입니다.', 'BEGINNER', 10),

(10, 'CODING', 'TypeScript 문자열', 'const message: string = "Hello, Simply Type";', 'TypeScript에서 문자열 타입 변수를 선언하는 코드입니다.', 'BEGINNER', 10),
(10, 'CODING', 'TypeScript 숫자', 'let count: number = 0;', 'TypeScript에서 숫자 타입 변수를 선언하는 코드입니다.', 'BEGINNER', 10),
(10, 'CODING', 'TypeScript 함수', 'function add(a: number, b: number): number { return a + b; }', 'TypeScript에서 매개변수와 반환 타입을 지정한 함수입니다.', 'BEGINNER', 10);

INSERT INTO badge
(badge_code, badge_name, description, condition_type, condition_value)
VALUES
('FIRST_PRACTICE', '첫 연습 배지', '첫 타자연습을 완료하면 획득합니다.', 'COMPLETED_TOTAL', 1),
('STEADY_10', '꾸준한 연습 배지', '연습을 10회 완료하면 획득합니다.', 'COMPLETED_TOTAL', 10),
('PERFECT_5', '무오타 배지', '오타 없이 5회 완료하면 획득합니다.', 'PERFECT_TOTAL', 5),
('PYTHON_BEGINNER', 'Python 입문 배지', 'Python 연습을 꾸준히 완료하면 획득합니다.', 'CATEGORY_COMPLETE', 10),
('UBUNTU_TERMINAL', 'Ubuntu 터미널 배지', 'Ubuntu 명령어 연습을 꾸준히 완료하면 획득합니다.', 'CATEGORY_COMPLETE', 10);

INSERT INTO daily_mission
(mission_code, mission_name, description, goal_count, reward_points)
VALUES
('DAILY_5', '오늘의 5문장', '오늘 연습 5개를 완료하세요.', 5, 100),
('ACCURACY_95', '정확도 95%', '정확도 95% 이상으로 연습을 완료하세요.', 1, 50),
('CODING_3', '코딩 연습 3개', '코딩 타자연습을 3개 완료하세요.', 3, 80);

INSERT INTO world_place
(place_code, place_name, category_id, description, unlock_level, icon, sort_order)
VALUES
('NORMAL_FOREST', '문장 숲', 1, '일반 문장을 입력하며 기본 타자 속도와 정확도를 키우는 공간입니다.', 1, '🌲', 1),
('UBUNTU_ROOM', 'Ubuntu 터미널실', 4, '기본 Linux 명령어를 손으로 입력하며 터미널 감각을 익힙니다.', 1, '🖥️', 2),
('PYTHON_LAB', 'Python 연구소', 5, 'Python 기초 코드를 타이핑합니다.', 1, '🐍', 3),
('JS_STUDIO', 'JavaScript 스튜디오', 6, '웹 개발 핵심 문법을 손끝으로 익힙니다.', 1, '⚡', 4),
('HTML_CSS_WORKSHOP', 'HTML/CSS 디자인 공방', 7, '웹 화면 구조와 스타일 코드를 직접 입력합니다.', 1, '🎨', 5),
('JAVA_ENGINE', 'Java 엔진룸', 9, 'Java 기본 문법을 연습하는 공간입니다.', 1, '☕', 6),
('TS_ACADEMY', 'TypeScript 아카데미', 10, 'TypeScript 기초 문법을 익히는 공간입니다.', 1, '🔷', 7);

INSERT INTO ad_setting
(ad_position, ad_name, ad_code, is_active)
VALUES
('MAIN_BOTTOM', '메인 화면 하단 광고', '', TRUE),
('RESULT_BOTTOM', '결과 화면 하단 광고', '', TRUE),
('RECORDS_BOTTOM', '기록 화면 하단 광고', '', TRUE),
('PRACTICE_SIDE', '연습 화면 사이드 광고', '', TRUE),
('WORLD_BOTTOM', '월드 화면 하단 광고', '', TRUE);
