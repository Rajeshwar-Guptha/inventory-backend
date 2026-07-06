package com.inventory.inventory_backend.service;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.util.Arrays;
import java.util.List;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import java.nio.file.StandardCopyOption;

import org.springframework.web.multipart.MultipartFile;

import com.inventory.inventory_backend.util.ShaUtil;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.inventory.inventory_backend.model.StockMovement;

@Service
public class MovementService {

    private final ObjectMapper objectMapper = new ObjectMapper();

    public List<StockMovement> getAllMovements() throws IOException {

        File file = new ClassPathResource("movements.json").getFile();

        return objectMapper.readValue(
                file,
                new TypeReference<List<StockMovement>>() {
                });

    }
    public List<StockMovement> verifyAndSaveFile(MultipartFile file, String sha256) throws Exception {

        byte[] fileBytes = file.getBytes();

        String generatedHash = ShaUtil.generateSha256(fileBytes);

        if (!generatedHash.equalsIgnoreCase(sha256)) {
            throw new RuntimeException("SHA-256 validation failed.");
        }

        List<StockMovement> movements = objectMapper.readValue(
                fileBytes,
                new TypeReference<List<StockMovement>>() {
                });

        File destination = new ClassPathResource("movements.json").getFile();

        Files.copy(file.getInputStream(),
                destination.toPath(),
                StandardCopyOption.REPLACE_EXISTING);

        return movements;
    }

}