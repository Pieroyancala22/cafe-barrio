import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CafeService } from './services/cafe.service';
import { Categoria, ItemCarrito, Pedido, PedidoRequest, Producto } from './models/cafe.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private cafeService = inject(CafeService);

  // Navegación principal: 'tienda' | 'admin'
  vistaActual = signal<'tienda' | 'admin'>('tienda');
  tabAdmin = signal<'pedidos' | 'productos'>('pedidos');

  // Datos del servidor
  categorias = signal<Categoria[]>([]);
  productos = signal<Producto[]>([]);
  productosAdmin = signal<Producto[]>([]);
  pedidos = signal<Pedido[]>([]);

  // Filtros catálogo
  categoriaSeleccionada = signal<number | null>(null);
  busqueda = signal<string>('');

  // Productos filtrados en tiempo real
  productosFiltrados = computed(() => {
    const term = this.busqueda().toLowerCase().trim();
    const catId = this.categoriaSeleccionada();
    return this.productos().filter(p => {
      const coincideCat = catId === null || p.categoria?.id === catId;
      const coincideTexto = !term || p.nombre.toLowerCase().includes(term) || (p.descripcion || '').toLowerCase().includes(term);
      return coincideCat && coincideTexto;
    });
  });

  // Carrito de compras
  carrito = signal<ItemCarrito[]>([]);
  carritoAbierto = signal<boolean>(false);

  totalItemsCarrito = computed(() =>
    this.carrito().reduce((acc, item) => acc + item.cantidad, 0)
  );

  totalMontoCarrito = computed(() =>
    this.carrito().reduce((acc, item) => acc + (item.producto.precio * item.cantidad), 0)
  );

  // Formulario Checkout
  clienteNombre = '';
  clienteCelular = '';
  metodoEntrega = 'RECOJO';
  direccion = '';
  notas = '';
  enviandoPedido = signal<boolean>(false);
  pedidoConfirmado = signal<Pedido | null>(null);
  mensajeError = signal<string | null>(null);

  // Formulario Admin Producto (Crear / Editar)
  modalProductoAbierto = signal<boolean>(false);
  editandoProductoId = signal<number | null>(null);
  formProducto = {
    nombre: '',
    descripcion: '',
    precio: 0,
    stock: 10,
    imagenUrl: '',
    activo: true,
    categoriaId: 1
  };

  ngOnInit(): void {
    this.cargarDatosIniciales();
  }

  cargarDatosIniciales(): void {
    this.cafeService.getCategorias().subscribe({
      next: (cats) => {
        this.categorias.set(cats);
        if (cats.length > 0 && !this.formProducto.categoriaId) {
          this.formProducto.categoriaId = cats[0].id;
        }
      },
      error: () => this.mostrarError('No se pudo conectar con el servidor Spring Boot en el puerto 8080.')
    });

    this.cargarProductosTienda();
  }

  cargarProductosTienda(): void {
    this.cafeService.getProductos().subscribe({
      next: (prods) => this.productos.set(prods)
    });
  }

  cargarDatosAdmin(): void {
    this.cafeService.getPedidos().subscribe({
      next: (peds) => this.pedidos.set(peds)
    });
    this.cafeService.getTodosProductosAdmin().subscribe({
      next: (prods) => this.productosAdmin.set(prods)
    });
  }

  cambiarVista(vista: 'tienda' | 'admin'): void {
    this.vistaActual.set(vista);
    if (vista === 'admin') {
      this.cargarDatosAdmin();
    } else {
      this.cargarProductosTienda();
    }
  }

  // --- Lógica del Carrito ---
  agregarAlCarrito(producto: Producto): void {
    if (producto.stock <= 0) return;

    this.carrito.update(items => {
      const existente = items.find(i => i.producto.id === producto.id);
      if (existente) {
        if (existente.cantidad >= producto.stock) {
          this.mostrarError(`Solo hay ${producto.stock} unidades disponibles de ${producto.nombre}`);
          return items;
        }
        return items.map(i =>
          i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i
        );
      }
      return [...items, { producto, cantidad: 1 }];
    });
    this.carritoAbierto.set(true);
  }

  actualizarCantidad(productoId: number, delta: number): void {
    this.carrito.update(items =>
      items
        .map(item => {
          if (item.producto.id !== productoId) return item;
          const nuevaCant = item.cantidad + delta;
          if (nuevaCant > item.producto.stock) {
            this.mostrarError(`Stock máximo alcanzado (${item.producto.stock})`);
            return item;
          }
          return { ...item, cantidad: nuevaCant };
        })
        .filter(item => item.cantidad > 0)
    );
  }

  eliminarDelCarrito(productoId: number): void {
    this.carrito.update(items => items.filter(i => i.producto.id !== productoId));
  }

  confirmarPedido(): void {
    if (!this.clienteNombre.trim() || !this.clienteCelular.trim()) {
      this.mostrarError('Por favor ingresa tu nombre y número de celular.');
      return;
    }
    if (this.metodoEntrega === 'DELIVERY' && !this.direccion.trim()) {
      this.mostrarError('Por favor ingresa tu dirección para el delivery.');
      return;
    }
    if (this.carrito().length === 0) return;

    this.enviandoPedido.set(true);
    this.mensajeError.set(null);

    const request: PedidoRequest = {
      clienteNombre: this.clienteNombre.trim(),
      clienteCelular: this.clienteCelular.trim(),
      metodoEntrega: this.metodoEntrega,
      direccion: this.metodoEntrega === 'DELIVERY' ? this.direccion.trim() : undefined,
      notas: this.notas.trim() || undefined,
      items: this.carrito().map(i => ({
        productoId: i.producto.id!,
        cantidad: i.cantidad
      }))
    };

    this.cafeService.crearPedido(request).subscribe({
      next: (pedidoCreado) => {
        this.enviandoPedido.set(false);
        this.pedidoConfirmado.set(pedidoCreado);
        this.carrito.set([]);
        this.clienteNombre = '';
        this.clienteCelular = '';
        this.direccion = '';
        this.notas = '';
        this.cargarProductosTienda(); // Actualiza stock en vivo
      },
      error: (err) => {
        this.enviandoPedido.set(false);
        this.mostrarError(err.error?.error || 'Ocurrió un error al procesar tu pedido.');
      }
    });
  }

  // --- Lógica Admin ---
  cambiarEstadoPedido(pedido: Pedido, nuevoEstado: string): void {
    this.cafeService.cambiarEstadoPedido(pedido.id, nuevoEstado).subscribe({
      next: () => {
        this.cargarDatosAdmin();
        this.cargarProductosTienda();
      },
      error: (err) => this.mostrarError(err.error?.error || 'No se pudo actualizar el estado')
    });
  }

  abrirModalNuevoProducto(): void {
    this.editandoProductoId.set(null);
    this.formProducto = {
      nombre: '',
      descripcion: '',
      precio: 0,
      stock: 15,
      imagenUrl: 'https://unsplash.com',
      activo: true,
      categoriaId: this.categorias()[0]?.id || 1
    };
    this.modalProductoAbierto.set(true);
  }

  abrirModalEditarProducto(prod: Producto): void {
    this.editandoProductoId.set(prod.id!);
    this.formProducto = {
      nombre: prod.nombre,
      descripcion: prod.descripcion,
      precio: prod.precio,
      stock: prod.stock,
      imagenUrl: prod.imagenUrl,
      activo: prod.activo,
      categoriaId: prod.categoria?.id || 1
    };
    this.modalProductoAbierto.set(true);
  }

  guardarProductoAdmin(): void {
    const cat = this.categorias().find(c => c.id === Number(this.formProducto.categoriaId));
    if (!cat || !this.formProducto.nombre.trim() || this.formProducto.precio <= 0) {
      this.mostrarError('Completa nombre, categoría y un precio mayor a 0.');
      return;
    }

    const payload: Producto = {
      nombre: this.formProducto.nombre.trim(),
      descripcion: this.formProducto.descripcion.trim(),
      precio: Number(this.formProducto.precio),
      stock: Number(this.formProducto.stock),
      imagenUrl: this.formProducto.imagenUrl.trim(),
      activo: this.formProducto.activo,
      categoria: cat
    };

    const idEditar = this.editandoProductoId();
    const peticion = idEditar
      ? this.cafeService.actualizarProducto(idEditar, payload)
      : this.cafeService.crearProducto(payload);

    peticion.subscribe({
      next: () => {
        this.modalProductoAbierto.set(false);
        this.cargarDatosAdmin();
        this.cargarProductosTienda();
      },
      error: () => this.mostrarError('Error al guardar el producto.')
    });
  }

  desactivarProducto(prod: Producto): void {
    if (!prod.id) return;
    this.cafeService.eliminarProducto(prod.id).subscribe({
      next: () => {
        this.cargarDatosAdmin();
        this.cargarProductosTienda();
      }
    });
  }

  mostrarError(msg: string): void {
    this.mensajeError.set(msg);
    setTimeout(() => this.mensajeError.set(null), 4500);
  }
}
