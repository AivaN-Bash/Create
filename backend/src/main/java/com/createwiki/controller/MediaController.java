package com.createwiki.controller;

import com.createwiki.model.WikiMedia;
import com.createwiki.service.MediaStorageService;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.time.Duration;
import java.util.Map;

@RestController
public class MediaController {

    private final MediaStorageService storageService;

    public MediaController(MediaStorageService storageService) {
        this.storageService = storageService;
    }

    @PostMapping("/api/uploads")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> upload(@RequestParam("file") MultipartFile file) {
        String url = storageService.store(file);
        return Map.of("url", url);
    }

    @GetMapping("/uploads/{filename}")
    public ResponseEntity<byte[]> serve(@PathVariable("filename") String filename) {
        WikiMedia media = storageService.findById(filename)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Media not found"));
        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(media.getContentType()))
            .header("X-Content-Type-Options", "nosniff")
            .cacheControl(CacheControl.maxAge(Duration.ofDays(365)).cachePublic().immutable())
            .body(media.getData());
    }
}
