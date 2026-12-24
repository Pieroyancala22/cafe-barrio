package com.consigueventas.cafebarrio.dto;

import lombok.Data;

@Data
public class ItemPedidoRequest {
    private Long productoId;
    private Integer cantidad;
}
