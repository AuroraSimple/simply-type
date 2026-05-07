package com.simplytype;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
public class TypingApiController {

    private final JdbcTemplate jdbcTemplate;

    public TypingApiController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/api/db/ping")
    public Map<String, Object> dbPing() {
        Integer result = jdbcTemplate.queryForObject("SELECT 1", Integer.class);

        return Map.of(
                "success", true,
                "message", "DB 연결 성공",
                "result", result
        );
    }

    @GetMapping("/api/categories")
    public List<Map<String, Object>> categories() {
        String sql = """
                SELECT
                    category_id,
                    category_code,
                    category_name,
                    category_type,
                    description,
                    sort_order
                FROM typing_category
                WHERE is_active = TRUE
                ORDER BY sort_order ASC
                """;

        return jdbcTemplate.queryForList(sql);
    }

    @GetMapping("/api/contents")
    public List<Map<String, Object>> contents(
            @RequestParam(required = false) String category
    ) {
        if (category == null || category.isBlank()) {
            String sql = """
                    SELECT
                        pc.content_id,
                        tc.category_name,
                        tc.category_code,
                        pc.content_type,
                        pc.title,
                        pc.practice_text,
                        pc.description,
                        pc.difficulty,
                        pc.point_reward
                    FROM practice_content pc
                    JOIN typing_category tc ON pc.category_id = tc.category_id
                    WHERE pc.is_active = TRUE
                    ORDER BY tc.sort_order ASC, pc.content_id ASC
                    """;

            return jdbcTemplate.queryForList(sql);
        }

        String sql = """
                SELECT
                    pc.content_id,
                    tc.category_name,
                    tc.category_code,
                    pc.content_type,
                    pc.title,
                    pc.practice_text,
                    pc.description,
                    pc.difficulty,
                    pc.point_reward
                FROM practice_content pc
                JOIN typing_category tc ON pc.category_id = tc.category_id
                WHERE pc.is_active = TRUE
                  AND (
                    LOWER(tc.category_name) = LOWER(?)
                    OR LOWER(tc.category_code) = LOWER(?)
                  )
                ORDER BY pc.content_id ASC
                """;

        return jdbcTemplate.queryForList(sql, category, category);
    }

    @GetMapping("/api/world")
    public List<Map<String, Object>> worldPlaces() {
        String sql = """
                SELECT
                    wp.place_id,
                    wp.place_code,
                    wp.place_name,
                    wp.description,
                    wp.unlock_level,
                    wp.icon,
                    tc.category_name,
                    tc.category_code
                FROM world_place wp
                LEFT JOIN typing_category tc ON wp.category_id = tc.category_id
                WHERE wp.is_active = TRUE
                ORDER BY wp.sort_order ASC
                """;

        return jdbcTemplate.queryForList(sql);
    }
}
