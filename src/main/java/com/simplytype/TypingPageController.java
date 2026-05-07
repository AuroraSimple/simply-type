package com.simplytype;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class TypingPageController {

    @GetMapping("/")
    public String home() {
        return "forward:/index.html";
    }

    @GetMapping("/practice/normal")
    public String normalPractice() {
        return "forward:/practice-normal.html";
    }

    @GetMapping("/practice/dev")
    public String devPractice() {
        return "forward:/practice-dev.html";
    }

    @GetMapping("/result")
    public String result() {
        return "forward:/result.html";
    }

    @GetMapping("/records")
    public String records() {
        return "forward:/records.html";
    }

    @GetMapping("/admin/contents")
    public String adminContents() {
        return "forward:/admin-contents.html";
    }

    @GetMapping("/admin/ads")
    public String adminAds() {
        return "forward:/admin-ads.html";
    }

    @GetMapping("/world")
    public String world() {
        return "forward:/world.html";
    }


    @GetMapping("/practice/error")
    public String errorPractice() {
        return "forward:/practice-error.html";
    }

}
