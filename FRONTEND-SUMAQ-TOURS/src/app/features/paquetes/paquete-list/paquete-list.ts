
import {
  Component,
  computed,
  inject,
  OnInit,
  signal
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Paquete } from '../../../core/services/paquete';
import { PaqueteResponse } from '../../../shared/models/paquete.model';


type FiltroPrecio =
  | 'TODOS'
  | 'MENOR'
  | 'MAYOR'
  | 'HASTA_300'
  | '300_600'
  | 'MAS_600';


@Component({
  selector: 'app-paquete-list',

  imports: [
    CommonModule,
    RouterLink,
    MatProgressSpinnerModule
  ],

  templateUrl: './paquete-list.html',
  styleUrl: './paquete-list.scss'
})
export class PaqueteList implements OnInit {

  private readonly paqueteService = inject(Paquete);


  // ========================================
  // ESTADOS
  // ========================================

  readonly paquetes = signal<PaqueteResponse[]>([]);

  readonly loading = signal(true);

  readonly errorMessage = signal('');


  // ========================================
  // BÚSQUEDA Y FILTROS
  // ========================================

  readonly textoBusqueda = signal('');

  readonly filtroPrecio = signal<FiltroPrecio>('TODOS');


  readonly hayFiltrosActivos = computed(() => {

    return (
      this.textoBusqueda().trim().length > 0 ||
      this.filtroPrecio() !== 'TODOS'
    );

  });


  // ========================================
  // PAQUETES FILTRADOS
  // ========================================

  readonly paquetesFiltrados = computed(() => {

    const texto = this.textoBusqueda()
      .trim()
      .toLowerCase();

    const filtro = this.filtroPrecio();


    let resultado = this.paquetes().filter(paquete => {

      if (!texto) {
        return true;
      }


      const coincideNombre =
        paquete.nombre?.toLowerCase().includes(texto) ?? false;


      const coincideDescripcion =
        paquete.descripcion?.toLowerCase().includes(texto) ?? false;


      const coincideDestino =
        paquete.tours?.some(tour =>
          tour.destinoNombre?.toLowerCase().includes(texto)
        ) ?? false;


      return (
        coincideNombre ||
        coincideDescripcion ||
        coincideDestino
      );

    });


    // ========================================
    // FILTROS DE PRECIO
    // ========================================

    switch (filtro) {

      case 'MENOR':

        resultado = [...resultado].sort(
          (a, b) => a.precio - b.precio
        );

        break;


      case 'MAYOR':

        resultado = [...resultado].sort(
          (a, b) => b.precio - a.precio
        );

        break;


      case 'HASTA_300':

        resultado = resultado.filter(
          paquete => paquete.precio <= 300
        );

        break;


      case '300_600':

        resultado = resultado.filter(
          paquete =>
            paquete.precio > 300 &&
            paquete.precio <= 600
        );

        break;


      case 'MAS_600':

        resultado = resultado.filter(
          paquete => paquete.precio > 600
        );

        break;

    }


    return resultado;

  });


  // ========================================
  // INICIALIZACIÓN
  // ========================================

  ngOnInit(): void {
    this.cargarPaquetes();
  }


  // ========================================
  // CARGAR PAQUETES
  // ========================================

  cargarPaquetes(): void {

    this.loading.set(true);

    this.errorMessage.set('');


    this.paqueteService.listarPublicos().subscribe({

      next: paquetes => {

        this.paquetes.set(paquetes);

        this.loading.set(false);

      },

      error: error => {

        console.error(
          'Error cargando paquetes:',
          error
        );

        this.loading.set(false);

        this.errorMessage.set(
          'No fue posible cargar los paquetes turísticos.'
        );

      }

    });

  }


  // ========================================
  // ACTUALIZAR BÚSQUEDA
  // ========================================

  actualizarBusqueda(valor: string): void {

    this.textoBusqueda.set(valor);

  }


  // ========================================
  // APLICAR BÚSQUEDA
  // ========================================

  aplicarBusqueda(): void {

    this.textoBusqueda.update(
      valor => valor.trim()
    );

  }


  // ========================================
  // LIMPIAR SOLO LA BÚSQUEDA
  // ========================================

  limpiarBusqueda(): void {

    this.textoBusqueda.set('');

  }


  // ========================================
  // ACTUALIZAR FILTRO
  // ========================================

  actualizarFiltro(valor: string): void {

    this.filtroPrecio.set(
      valor as FiltroPrecio
    );

  }


  // ========================================
  // LIMPIAR TODOS LOS FILTROS
  // ========================================

  limpiarFiltros(): void {

    this.textoBusqueda.set('');

    this.filtroPrecio.set('TODOS');

  }

}
