package com.backend.services;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.backend.dtos.CreateSheetRequest;
import com.backend.dtos.SheetResponseDto;
import com.backend.dtos.UpdateSheetRequest;
import com.backend.entities.Sheet;
import com.backend.repository.SheetProblemsRepository;
import com.backend.repository.SheetRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class SheetServiceImpl
        implements SheetService {

    private final SheetRepository sheetRepository;
    private final SheetProblemsRepository sheetProblemRepository;

    private final ModelMapper modelMapper;

    @Override
    public SheetResponseDto createSheet(
            CreateSheetRequest request) {

        if(sheetRepository.existsByTitle(
                request.getTitle())) {

            throw new RuntimeException(
                    "Sheet already exists"
            );
        }

        Sheet sheet = modelMapper.map(
                request,
                Sheet.class
        );

        Sheet savedSheet =
                sheetRepository.save(sheet);

        return modelMapper.map(
                savedSheet,
                SheetResponseDto.class
        );
    }

    @Override
    public List<SheetResponseDto>
    getAllSheets() {

        return sheetRepository.findAll()
                .stream()
                .map(sheet ->
                        modelMapper.map(
                                sheet,
                                SheetResponseDto.class))
                .toList();
    }

    @Override
    public SheetResponseDto getSheetById(
            Long sheetId) {

        Sheet sheet = sheetRepository
                .findById(sheetId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Sheet not found"));

        return modelMapper.map(
                sheet,
                SheetResponseDto.class
        );
    }

    @Override
    public SheetResponseDto updateSheet(
            Long sheetId,
            UpdateSheetRequest request) {

        Sheet sheet = sheetRepository
                .findById(sheetId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Sheet not found"));

        sheet.setTitle(request.getTitle());
        sheet.setDescription(
                request.getDescription());

        Sheet updatedSheet =
                sheetRepository.save(sheet);

        return modelMapper.map(
                updatedSheet,
                SheetResponseDto.class
        );
    }

    @Override
    public void deleteSheet(
            Long sheetId) {

        Sheet sheet = sheetRepository
                .findById(sheetId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Sheet not found"));
        
        sheetProblemRepository.deleteBySheetId(sheetId);

        sheetRepository.delete(sheet);
    }
    
    
}
