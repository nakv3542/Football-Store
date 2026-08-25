package com.footballstore.api.order;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record OrderLineRequest(
        @NotBlank @Size(max = 36) String productId,
        @NotBlank @Size(max = 40) String size,
        @Min(1) @Max(20) int quantity) {
}
