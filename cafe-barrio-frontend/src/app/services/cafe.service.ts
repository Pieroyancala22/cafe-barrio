import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categoria, Pedido, PedidoRequest, Producto } from '../models/cafe.models';

@Injectable({
  providedIn: 'root'
})
export class CafeService {
  private http = inject(HttpClient);
  private apiUrl = 'https://cafe-barrio-api.onrender.com/api';

  // Categorías
  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.apiUrl}/categorias`);
  }

  // Productos
  getProductos(categoriaId?: number): Observable<Producto[]> {
    const url = categoriaId
      ? `${this.apiUrl}/productos?categoriaId=${categoriaId}`
      : `${this.apiUrl}/productos`;
    return this.http.get<Producto[]>(url);
  }

  getTodosProductosAdmin(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/productos/todos`);
  }

  crearProducto(producto: Producto): Observable<Producto> {
    return this.http.post<Producto>(`${this.apiUrl}/productos`, producto);
  }

  actualizarProducto(id: number, producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.apiUrl}/productos/${id}`, producto);
  }

  eliminarProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/productos/${id}`);
  }

  // Pedidos
  crearPedido(pedido: PedidoRequest): Observable<Pedido> {
    return this.http.post<Pedido>(`${this.apiUrl}/pedidos`, pedido);
  }

  getPedidos(): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(`${this.apiUrl}/pedidos`);
  }

  cambiarEstadoPedido(id: number, estado: string): Observable<Pedido> {
    return this.http.patch<Pedido>(`${this.apiUrl}/pedidos/${id}/estado`, { estado });
  }
}
