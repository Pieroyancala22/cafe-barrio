package com.consigueventas.cafebarrio.config;

import com.consigueventas.cafebarrio.model.Categoria;
import com.consigueventas.cafebarrio.model.Producto;
import com.consigueventas.cafebarrio.repository.CategoriaRepository;
import com.consigueventas.cafebarrio.repository.ProductoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final CategoriaRepository categoriaRepository;
    private final ProductoRepository productoRepository;

    @Override
    public void run(String... args) {
        if (categoriaRepository.count() == 0) {
            Categoria cafes = new Categoria();
            cafes.setNombre("Cafés Calientes");
            cafes.setDescripcion("Granos peruanos recién molidos y pasados al momento");

            Categoria frias = new Categoria();
            frias.setNombre("Bebidas Frías");
            frias.setDescripcion("Frappés, cold brew y jugos naturales");

            Categoria postres = new Categoria();
            postres.setNombre("Postres y Panadería");
            postres.setDescripcion("Dulces artesanales y sándwiches recién horneados");

            categoriaRepository.saveAll(List.of(cafes, frias, postres));

            Producto p1 = new Producto();
            p1.setNombre("Cappuccino Clásico");
            p1.setDescripcion("Espresso doble con leche vaporizada y espuma cremosa");
            p1.setPrecio(new BigDecimal("10.50"));
            p1.setStock(25);
            p1.setImagenUrl("https://unsplash.com");
            p1.setCategoria(cafes);

            Producto p2 = new Producto();
            p2.setNombre("Americano de la Casa");
            p2.setDescripcion("Café pasado de Chanchamayo, suave y aromático");
            p2.setPrecio(new BigDecimal("7.50"));
            p2.setStock(30);
            p2.setImagenUrl("https://unsplash.com");
            p2.setCategoria(cafes);

            Producto p3 = new Producto();
            p3.setNombre("Frappé de Mocca");
            p3.setDescripcion("Café helado batido con chocolate bitter y crema chantilly");
            p3.setPrecio(new BigDecimal("14.00"));
            p3.setStock(15);
            p3.setImagenUrl("https://unsplash.com");
            p3.setCategoria(frias);

            Producto p4 = new Producto();
            p4.setNombre("Cheesecake de Maracuyá");
            p4.setDescripcion("Base crocante de galleta con crema de queso y jalea natural");
            p4.setPrecio(new BigDecimal("12.00"));
            p4.setStock(10);
            p4.setImagenUrl("https://unsplash.com");
            p4.setCategoria(postres);

            Producto p5 = new Producto();
            p5.setNombre("Croissant Mixto");
            p5.setDescripcion("Croissant de mantequilla relleno de jamón inglés y queso edam");
            p5.setPrecio(new BigDecimal("9.50"));
            p5.setStock(12);
            p5.setImagenUrl("https://unsplash.com");
            p5.setCategoria(postres);

            productoRepository.saveAll(List.of(p1, p2, p3, p4, p5));
            System.out.println(">>> Datos iniciales de Café de Barrio cargados en PostgreSQL <<<");
        }
    }
}
