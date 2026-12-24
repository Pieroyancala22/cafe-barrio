package com.consigueventas.cafebarrio.repository;

import com.consigueventas.cafebarrio.model.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    List<Pedido> findAllByOrderByFechaCreacionDesc();
}
