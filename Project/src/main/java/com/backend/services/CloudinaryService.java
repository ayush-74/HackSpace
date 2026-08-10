package com.backend.services;

import java.io.IOException;
import java.util.Map;

import org.springframework.web.multipart.MultipartFile;

public interface CloudinaryService {

	Map uploadFile(MultipartFile file, String fileName) throws IOException;

    void deleteFile(String fileUrl) throws IOException;

}