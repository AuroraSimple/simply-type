CREATE DATABASE IF NOT EXISTS simply_type
DEFAULT CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE simply_type;

DROP TABLE IF EXISTS practice_result;
DROP TABLE IF EXISTS practice_content;
DROP TABLE IF EXISTS ad_setting;
DROP TABLE IF EXISTS typing_category;

CREATE TABLE typing_category (
    category_id BIGINT AUTO_INCREMENT PRIMARY KEY,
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
    is_active BOOLEAN DEFAULT TRUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_practice_content_category
        FOREIGN KEY (category_id)
        REFERENCES typing_category(category_id)
);

CREATE TABLE practice_result (
    result_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(100),
    practice_type VARCHAR(30) NOT NULL,
    category_id BIGINT,
    content_id BIGINT,
    speed_cpm INT NOT NULL,
    accuracy_rate DECIMAL(5,2) NOT NULL,
    error_count INT NOT NULL,
    elapsed_seconds INT NOT NULL,
    typed_text TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_practice_result_category
        FOREIGN KEY (category_id)
        REFERENCES typing_category(category_id),

    CONSTRAINT fk_practice_result_content
        FOREIGN KEY (content_id)
        REFERENCES practice_content(content_id)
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
(category_name, category_type, description, sort_order)
VALUES
('단문', 'NORMAL', '짧은 일반 문장 타자연습', 1),
('장문', 'NORMAL', '긴 일반 문장 타자연습', 2),
('속담', 'NORMAL', '속담과 짧은 문구 타자연습', 3),
('Ubuntu', 'DEV', 'Ubuntu Linux 기본 명령어 연습', 10),
('Git', 'DEV', 'Git 버전관리 명령어 연습', 11),
('Docker', 'DEV', 'Docker 컨테이너 명령어 연습', 12),
('Nginx', 'DEV', 'Nginx 웹서버 명령어 연습', 13),
('Redis', 'DEV', 'Redis 서버 명령어 연습', 14),
('SQL', 'DEV', 'SQL 쿼리 연습', 15);

INSERT INTO practice_content
(category_id, content_type, title, practice_text, description, difficulty)
VALUES
(1, 'NORMAL', '기본 단문 1', '오늘도 꾸준히 연습하면 실력이 쌓인다.', '짧은 문장을 정확하게 입력하는 기본 연습입니다.', 'BEGINNER'),
(2, 'NORMAL', '기본 장문 1', '작은 습관이 쌓이면 어느 날 손끝에서 자신감이 자라난다.', '긴 문장을 입력하며 집중력과 정확도를 함께 연습합니다.', 'BEGINNER'),
(3, 'NORMAL', '속담 1', '천 리 길도 한 걸음부터 시작된다.', '익숙한 문장으로 리듬감 있게 타자 연습을 합니다.', 'BEGINNER'),

(4, 'DEV', 'Ubuntu Nginx 상태 확인', 'sudo systemctl status nginx', 'Nginx 서비스가 현재 실행 중인지 확인하는 명령어입니다.', 'BEGINNER'),
(5, 'DEV', 'Git 커밋', 'git add . && git commit -m "first commit"', '변경된 파일을 스테이징하고 커밋 메시지와 함께 저장합니다.', 'BEGINNER'),
(6, 'DEV', 'Docker 컨테이너 목록', 'docker ps -a', '실행 중이거나 종료된 Docker 컨테이너 목록을 확인합니다.', 'BEGINNER'),
(8, 'DEV', 'Redis 연결 확인', 'redis-cli ping', 'Redis 서버가 정상 응답하는지 확인합니다.', 'BEGINNER'),
(9, 'DEV', 'SQL 결과 조회', 'SELECT * FROM practice_result ORDER BY created_at DESC;', '연습 결과를 최신순으로 조회합니다.', 'BEGINNER');

INSERT INTO ad_setting
(ad_position, ad_name, ad_code, is_active)
VALUES
('MAIN_BOTTOM', '메인 화면 하단 광고', '', TRUE),
('RESULT_BOTTOM', '결과 화면 하단 광고', '', TRUE),
('RECORDS_BOTTOM', '기록 화면 하단 광고', '', TRUE),
('DEV_SIDE', '개발자 연습 설명 영역 광고', '', TRUE);
