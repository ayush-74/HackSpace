package com.backend.dtos;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateSheetRequest {

    private String title;

    private String description;
}