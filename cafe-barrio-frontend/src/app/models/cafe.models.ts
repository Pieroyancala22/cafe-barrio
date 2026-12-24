export interface Categoria {
  id: number;
  nombre: string;
  descripcion?: string;
}

export interface Producto {
  id?: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  imagenUrl: string;
  activo: boolean;
  categoria: Categoria;
}

export interface ItemCarrito {
  producto: Producto;
  cantidad: number;
}

export interface DetallePedido {
  id?: number;
  producto: Producto;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Pedido {
  id: number;
  clienteNombre: string;
  clienteCelular: string;
  metodoEntrega: string;
  direccion?: string;
  notas?: string;
  estado: string;
  total: number;
  fechaCreacion: string;
  detalles: DetallePedido[];
}

export interface PedidoRequest {
  clienteNombre: string;
  clienteCelular: string;
  metodoEntrega: string;
  direccion?: string;
  notas?: string;
  items: { productoId: number; cantidad: number }[];
}
