package com.consigueventas.cafebarrio.service;

import com.consigueventas.cafebarrio.dto.ItemPedidoRequest;
import com.consigueventas.cafebarrio.dto.PedidoRequest;
import com.consigueventas.cafebarrio.model.DetallePedido;
import com.consigueventas.cafebarrio.model.Pedido;
import com.consigueventas.cafebarrio.model.Producto;
import com.consigueventas.cafebarrio.repository.PedidoRepository;
import com.consigueventas.cafebarrio.repository.ProductoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PedidoService {

    private final PedidoRepository pedidoRepository;
    private final ProductoRepository productoRepository;

    @Transactional
    public Pedido crearPedido(PedidoRequest request) {
        Pedido pedido = new Pedido();
        pedido.setClienteNombre(request.getClienteNombre());
        pedido.setClienteCelular(request.getClienteCelular());
        pedido.setMetodoEntrega(request.getMetodoEntrega() != null ? request.getMetodoEntrega() : "RECOJO");
        pedido.setDireccion(request.getDireccion());
        pedido.setNotas(request.getNotas());
        pedido.setEstado("PENDIENTE");
        pedido.setFechaCreacion(LocalDateTime.now());

        BigDecimal total = BigDecimal.ZERO;

        for (ItemPedidoRequest itemReq : request.getItems()) {
            Producto producto = productoRepository.findById(itemReq.getProductoId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado con ID: " + itemReq.getProductoId()));

            if (!producto.getActivo()) {
                throw new RuntimeException("El producto no está disponible: " + producto.getNombre());
            }

            if (producto.getStock() < itemReq.getCantidad()) {
                throw new RuntimeException("Stock insuficiente para: " + producto.getNombre() + " (disponible: " + producto.getStock() + ")");
            }

            // Descontar stock automáticamente
            producto.setStock(producto.getStock() - itemReq.getCantidad());
            productoRepository.save(producto);

            // Crear detalle del pedido
            DetallePedido detalle = new DetallePedido();
            detalle.setPedido(pedido);
            detalle.setProducto(producto);
            detalle.setCantidad(itemReq.getCantidad());
            detalle.setPrecioUnitario(producto.getPrecio());

            BigDecimal subtotal = producto.getPrecio().multiply(BigDecimal.valueOf(itemReq.getCantidad()));
            detalle.setSubtotal(subtotal);

            pedido.getDetalles().add(detalle);
            total = total.add(subtotal);
        }

        pedido.setTotal(total);
        return pedidoRepository.save(pedido);
    }

    public List<Pedido> listarTodos() {
        return pedidoRepository.findAllByOrderByFechaCreacionDesc();
    }

    public Pedido obtenerPorId(Long id) {
        return pedidoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado con ID: " + id));
    }

    @Transactional
    public Pedido cambiarEstado(Long id, String nuevoEstado) {
        Pedido pedido = obtenerPorId(id);

        // Si se cancela un pedido que no estaba cancelado, devolvemos el stock
        if ("CANCELADO".equalsIgnoreCase(nuevoEstado) && !"CANCELADO".equalsIgnoreCase(pedido.getEstado())) {
            for (DetallePedido detalle : pedido.getDetalles()) {
                Producto producto = detalle.getProducto();
                producto.setStock(producto.getStock() + detalle.getCantidad());
                productoRepository.save(producto);
            }
        }

        pedido.setEstado(nuevoEstado.toUpperCase());
        return pedidoRepository.save(pedido);
    }
}
