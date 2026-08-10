package com.backend.dtos;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateSheetRequest {

    private String title;

    private String description;
}
