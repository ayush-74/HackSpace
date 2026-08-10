package com.backend.services;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CloudinaryServiceImpl implements CloudinaryService {

    private final Cloudinary cloudinary;

    @Override
    public Map uploadFile(MultipartFile file, String fileName) throws IOException {

        Map<String, Object> options = new HashMap<>();

        options.put("folder", "HackSpace");
        options.put("resource_type", "raw");
        options.put("public_id", fileName);
        options.put("overwrite", true);
        options.put("resource_type", "raw");

        return cloudinary.uploader().uploadLarge(
                file.getBytes(),
                options
        );
    }

    @Override
    public void deleteFile(String fileUrl) throws IOException {

        String publicId = extractPublicId(fileUrl);

        cloudinary.uploader().destroy(
                publicId,
                ObjectUtils.asMap(
                        "resource_type",
                        "raw"
                )
        );
    }

    private String extractPublicId(String fileUrl) {

        String[] parts = fileUrl.split("/");

        String fileName = parts[parts.length - 1];

        return "notes/" + fileName.substring(
                0,
                fileName.lastIndexOf(".")
        );
    }
    

}