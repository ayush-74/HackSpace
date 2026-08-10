package com.backend.services;

import java.util.List;

import com.backend.dtos.CreateSheetRequest;
import com.backend.dtos.SheetResponseDto;
import com.backend.dtos.UpdateSheetRequest;

public interface SheetService {

    SheetResponseDto createSheet(
            CreateSheetRequest request
    );

    List<SheetResponseDto> getAllSheets();

    SheetResponseDto getSheetById(
            Long sheetId
    );

    SheetResponseDto updateSheet(
            Long sheetId,
            UpdateSheetRequest request
    );

    void deleteSheet(
            Long sheetId
    );
    
    
}
