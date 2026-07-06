package com.inventory.inventory_backend.util;

import java.security.MessageDigest;

public class ShaUtil {

    public static String generateSha256(byte[] fileBytes) {

        try {

            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(fileBytes);

            StringBuilder sb = new StringBuilder();

            for (byte b : hash) {
                sb.append(String.format("%02x", b));
            }

            return sb.toString();

        } catch (Exception e) {
            throw new RuntimeException(e);
        }

    }

}