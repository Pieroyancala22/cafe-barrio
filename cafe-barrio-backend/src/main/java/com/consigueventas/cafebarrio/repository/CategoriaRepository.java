package com.consigueventas.cafebarrio.repository;

import com.consigueventas.cafebarrio.model.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
}
