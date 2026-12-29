package com.createwiki.service;

import com.createwiki.model.WikiMedia;
import com.createwiki.repository.WikiMediaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Service
public class MediaStorageService {

    // Capped at 4MB to fit inside Vercel Functions 4.5MB request payload limit
    private static final long MAX_BYTES = 4L * 1024L * 1024L;
    private static final Map<String, String> MIME_TO_FORMAT = Map.of(
        "image/png", "png",
        "image/jpeg", "jpeg",
        "image/webp", "webp",
        "image/gif", "gif"
    );
    private static final Map<String, String> FORMAT_TO_MIME = Map.of(
        "png", "image/png",
        "jpeg", "image/jpeg",
        "webp", "image/webp",
        "gif", "image/gif"
    );
    private static final Map<String, String> EXT_TO_FORMAT = Map.of(
        ".png", "png",
        ".jpg", "jpeg",
        ".jpeg", "jpeg",
        ".webp", "webp",
        ".gif", "gif"
    );

    private final WikiMediaRepository mediaRepository;

    public MediaStorageService(WikiMediaRepository mediaRepository) {
        this.mediaRepository = mediaRepository;
    }

    public String store(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No file uploaded");
        }
        if (file.getSize() > MAX_BYTES) {
            throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "File exceeds 4MB limit");
        }

        String ext = extractExtension(file.getOriginalFilename());
        String expectedFormat = EXT_TO_FORMAT.get(ext);
        if (expectedFormat == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unsupported file extension");
        }

        String contentType = file.getContentType();
        String mimeFormat = contentType == null ? null : MIME_TO_FORMAT.get(contentType.toLowerCase(Locale.ROOT));
        if (mimeFormat == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unsupported media type");
        }

        byte[] bytes;
        try {
            bytes = file.getBytes();
        } catch (IOException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unable to read uploaded file");
        }

        if (bytes.length > MAX_BYTES) {
            throw new ResponseStatusException(HttpStatus.PAYLOAD_TOO_LARGE, "File exceeds 4MB limit");
        }

        String detected = detectFormat(bytes, bytes.length);
        if (detected == null || !detected.equals(expectedFormat) || !detected.equals(mimeFormat)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "File signature does not match image format");
        }

        String safeExt = "jpeg".equals(detected) ? ".jpg" : "." + detected;
        String filename = UUID.randomUUID() + safeExt;
        mediaRepository.save(new WikiMedia(filename, FORMAT_TO_MIME.get(detected), bytes));
        return "/uploads/" + filename;
    }

    public Optional<WikiMedia> findById(String filename) {
        if (filename == null || filename.isBlank() || filename.contains("..") || filename.contains("/") || filename.contains("\\")) {
            return Optional.empty();
        }
        return mediaRepository.findById(filename);
    }

    private String extractExtension(String filename) {
        if (filename == null) {
            return "";
        }
        int dot = filename.lastIndexOf('.');
        if (dot < 0 || dot == filename.length() - 1) {
            return "";
        }
        return filename.substring(dot).toLowerCase(Locale.ROOT);
    }

    private String detectFormat(byte[] b, int len) {
        if (len >= 8
            && (b[0] & 0xFF) == 0x89 && b[1] == 0x50 && b[2] == 0x4E && b[3] == 0x47
            && b[4] == 0x0D && b[5] == 0x0A && b[6] == 0x1A && b[7] == 0x0A) {
            return "png";
        }
        if (len >= 3
            && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
            return "jpeg";
        }
        if (len >= 6
            && b[0] == 'G' && b[1] == 'I' && b[2] == 'F' && b[3] == '8'
            && (b[4] == '7' || b[4] == '9') && b[5] == 'a') {
            return "gif";
        }
        if (len >= 12
            && b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
            && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P') {
            return "webp";
        }
        return null;
    }
}
