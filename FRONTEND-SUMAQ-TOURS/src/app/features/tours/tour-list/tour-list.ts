
import {
  Component,
  computed,
  inject,
  OnInit,
  signal
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  RouterLink
} from '@angular/router';

import {
  MatProgressSpinnerModule
} from '@angular/material/progress-spinner';

import {
  Tour
} from '../../../core/services/tour';

import {
  TourResponse
} from '../../../shared/models/tour.model';


type FiltroPrecio =
  | 'TODOS'
  | 'MENOR'
  | 'MAYOR'
  | 'HASTA_150'
  | '150_300'
  | 'MAS_300';


@Component({
  selector: 'app-tour-list',

  imports: [
    CommonModule,
    RouterLink,
    MatProgressSpinnerModule
  ],

  templateUrl: './tour-list.html',
  styleUrl: './tour-list.scss'
})
export class TourList implements OnInit {

  private readonly tourService = inject(Tour);

  // =========================================
  // ESTADOS
  // =========================================

  readonly tours = signal<TourResponse[]>([]);

  readonly loading = signal(true);

  readonly errorMessage = signal('');

  readonly textoBusqueda = signal('');

  readonly filtroPrecio = signal<FiltroPrecio>('TODOS');


  // =========================================
  // TOURS FILTRADOS
  // =========================================

  readonly toursFiltrados = computed(() => {

    const texto = this.textoBusqueda()
      .trim()
      .toLowerCase();

    const filtro = this.filtroPrecio();

    let resultado = this.tours().filter(tour => {

      if (!texto) {
        return true;
      }

      const nombre = (tour.nombre ?? '').toLowerCase();
      const destino = (tour.destinoNombre ?? '').toLowerCase();
      const descripcion = (tour.descripcion ?? '').toLowerCase();
      const actividad = (tour.tipoActividad ?? '').toLowerCase();

      return (
        nombre.includes(texto) ||
        destino.includes(texto) ||
        descripcion.includes(texto) ||
        actividad.includes(texto)
      );

    });


    // FILTROS DE PRECIO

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


      case 'HASTA_150':

        resultado = resultado.filter(
          tour => tour.precio <= 150
        );

        break;


      case '150_300':

        resultado = resultado.filter(
          tour =>
            tour.precio > 150 &&
            tour.precio <= 300
        );

        break;


      case 'MAS_300':

        resultado = resultado.filter(
          tour => tour.precio > 300
        );

        break;

    }

    return resultado;

  });


  // =========================================
  // INICIALIZACIÓN
  // =========================================

  ngOnInit(): void {
    this.cargarTours();
  }


  // =========================================
  // CARGAR TOURS DESDE EL BACKEND
  // =========================================

  cargarTours(): void {

    this.loading.set(true);

    this.errorMessage.set('');

    this.tourService.listarPublicos().subscribe({

      next: tours => {

        this.tours.set(tours);

        this.loading.set(false);

      },

      error: error => {

        console.error(
          'Error cargando tours:',
          error
        );

        this.loading.set(false);

        this.errorMessage.set(
          'No fue posible cargar los tours. Inténtalo nuevamente.'
        );

      }

    });

  }


  // =========================================
  // ACTUALIZAR BÚSQUEDA
  // =========================================

  actualizarBusqueda(valor: string): void {

    this.textoBusqueda.set(valor);

  }


  // =========================================
  // APLICAR BÚSQUEDA
  // =========================================

  aplicarBusqueda(): void {

    this.textoBusqueda.update(
      valor => valor.trim()
    );

  }


  // =========================================
  // ACTUALIZAR FILTRO DE PRECIO
  // =========================================

  actualizarFiltro(valor: string): void {

    const filtrosValidos: FiltroPrecio[] = [
      'TODOS',
      'MENOR',
      'MAYOR',
      'HASTA_150',
      '150_300',
      'MAS_300'
    ];

    if (filtrosValidos.includes(valor as FiltroPrecio)) {

      this.filtroPrecio.set(
        valor as FiltroPrecio
      );

    }

  }


  // =========================================
  // LIMPIAR FILTROS
  // =========================================

  limpiarFiltros(): void {

    this.textoBusqueda.set('');

    this.filtroPrecio.set('TODOS');

  }

}
