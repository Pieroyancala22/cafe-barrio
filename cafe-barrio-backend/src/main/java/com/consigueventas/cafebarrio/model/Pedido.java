package com.consigueventas.cafebarrio.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Entity
@Table(name = "pedidos")
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El nombre del cliente es obligatorio")
    @Column(nullable = false)
    private String clienteNombre;

    @NotBlank(message = "El celular del cliente es obligatorio")
    @Column(nullable = false)
    private String clienteCelular;

    private String metodoEntrega; // RECOJO o DELIVERY
    private String direccion;
    private String notas;

    @Column(nullable = false)
    private String estado = "PENDIENTE"; // PENDIENTE, EN_PREPARACION, LISTO, ENTREGADO, CANCELADO

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal total = BigDecimal.ZERO;

    @Column(nullable = false)
    private LocalDateTime fechaCreacion = LocalDateTime.now();

    @OneToMany(mappedBy = "pedido", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference
    private List<DetallePedido> detalles = new ArrayList<>();
}
