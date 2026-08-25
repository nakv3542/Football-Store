package com.footballstore.api.order;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ShippingAddressRequest(
        @NotBlank @Size(max = 500) String address,
        @NotBlank @Size(max = 120) String city,
        @NotBlank @Size(max = 120) String country,
        @NotBlank @Size(max = 32) String postalCode,
        @NotBlank @Size(max = 40) String phone) {
}
