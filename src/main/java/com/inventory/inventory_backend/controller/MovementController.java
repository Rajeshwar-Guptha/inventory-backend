package com.inventory.inventory_backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.inventory.inventory_backend.model.StockMovement;
import com.inventory.inventory_backend.service.MovementService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class MovementController {

    @Autowired
    private MovementService movementService;

    @GetMapping("/movements")
    public List<StockMovement> getAllMovements() throws Exception {
        return movementService.getAllMovements();
    }

    @PostMapping("/verify-file")
    public List<StockMovement> verifyFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam("sha256") String sha256) throws Exception {

        return movementService.verifyAndSaveFile(file, sha256);
    }

}