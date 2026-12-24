package com.consigueventas.cafebarrio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;
import java.util.List;

@Data
public class PedidoRequest {

    @NotBlank(message = "El nombre del cliente es obligatorio")
    private String clienteNombre;

    @NotBlank(message = "El celular del cliente es obligatorio")
    private String clienteCelular;

    private String metodoEntrega; // RECOJO o DELIVERY
    private String direccion;
    private String notas;

    @NotEmpty(message = "El pedido debe tener al menos un producto")
    private List<ItemPedidoRequest> items;
}
