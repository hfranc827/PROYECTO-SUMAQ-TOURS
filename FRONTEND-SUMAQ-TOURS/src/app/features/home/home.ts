import {
  Component,
  OnInit,
  signal,
  computed,
  inject
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { forkJoin } from 'rxjs';


import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// SERVICIOS
import { Destino } from '../../core/services/destino';
import { Tour } from '../../core/services/tour';
import { Paquete } from '../../core/services/paquete';
import { Promocion } from '../../core/services/promocion';

// MODELOS
import { DestinoResponse } from '../../shared/models/destino.model';
import { TourResponse } from '../../shared/models/tour.model';
import { PaqueteResponse } from '../../shared/models/paquete.model';
import { PromocionResponse } from '../../shared/models/promocion.model';

// COMPONENTES
import { DestinoCard } from '../../shared/components/destino-card/destino-card';
import { TourCard } from '../../shared/components/tour-card/tour-card';
import { PaqueteCard } from '../../shared/components/paquete-card/paquete-card';
import { PromocionCard } from '../../shared/components/promocion-card/promocion-card';

// ============================================
// DATOS MOCK (DESACTIVADOS)
// ============================================

// import { MOCK_DESTINOS } from '../../mock-data/destinos.mock';
// import { MOCK_TOURS } from '../../mock-data/tours.mock';
// import { MOCK_PAQUETES } from '../../mock-data/paquetes.mock';
// import { MOCK_PROMOCIONES } from '../../mock-data/promociones.mock';


// ============================================
// MODELO DE DESTINOS DESTACADOS
// ============================================

interface DestinoDestacado {
  id: number;
  nombre: string;
  ubicacion: string;

  tituloLinea1: string;
  tituloLinea2: string;

  nombreLinea1: string;
  nombreLinea2: string;

  descripcion: string;

  imagen: string;
  imagenTarjeta: string;
}


@Component({
  selector: 'app-home',

  imports: [
    RouterLink,
    MatButtonModule,
    MatProgressSpinnerModule,
    DestinoCard,
    TourCard,
    PaqueteCard,
    PromocionCard
  ],

  templateUrl: './home.html',
  styleUrl: './home.scss'
})


export class Home implements OnInit {

  // SERVICIOS DEL BACKEND
private readonly destinoService = inject(Destino);
private readonly tourService = inject(Tour);
private readonly paqueteService = inject(Paquete);
private readonly promocionService = inject(Promocion);


  // ============================================
  // DESTINOS DEL CARRUSEL
  // ============================================

  readonly destinosDestacados: DestinoDestacado[] = [

    {
      id: 1,
      nombre: 'Machu Picchu',
      ubicacion: 'Cusco',

      tituloLinea1: 'DESCUBRE LA',
      tituloLinea2: 'MAGIA DEL PERÚ',

      nombreLinea1: 'MACHU',
      nombreLinea2: 'PICCHU',

      descripcion:
        'Descubre la magia de Machu Picchu y vive una experiencia inolvidable entre historia, naturaleza y cultura andina.',

      imagen: '/images/home/hero-machu-picchu.png',
      imagenTarjeta: '/images/home/destino-machu-picchu.jpg'
    },

    {
      id: 2,
      nombre: 'Montaña de Colores',
      ubicacion: 'Cusco',

      tituloLinea1: 'MONTAÑA',
      tituloLinea2: 'DE COLORES',

      nombreLinea1: 'MONTAÑA',
      nombreLinea2: 'DE COLORES',

      descripcion:
        'Déjate sorprender por los impresionantes colores naturales de los Andes y sus paisajes de altura.',

      imagen: '/images/home/destino-montana-colores.png',
      imagenTarjeta: '/images/home/destino-montana-colores.png'
    },

    {
      id: 3,
      nombre: 'Lago Titicaca',
      ubicacion: 'Puno',

      tituloLinea1: 'DESCUBRE EL',
      tituloLinea2: 'LAGO TITICACA',

      nombreLinea1: 'LAGO',
      nombreLinea2: 'TITICACA',

      descripcion:
        'Conoce el encanto del lago navegable más alto del mundo y las tradiciones de sus comunidades.',

      imagen: '/images/home/destino-lago-titicaca.png',
      imagenTarjeta: '/images/home/destino-lago-titicaca.png'
    },

    {
      id: 4,
      nombre: 'Líneas de Nazca',
      ubicacion: 'Ica',

      tituloLinea1: 'EL MISTERIO DE',
      tituloLinea2: 'LÍNEAS DE NAZCA',

      nombreLinea1: 'LÍNEAS',
      nombreLinea2: 'DE NAZCA',

      descripcion:
        'Explora los antiguos geoglifos de Nazca y descubre uno de los grandes misterios del patrimonio peruano.',

      imagen: '/images/home/destino-lineas-nazca.png',
      imagenTarjeta: '/images/home/destino-lineas-nazca.png'
    }

  ];


  // ============================================
  // ESTADO DEL CARRUSEL
  // ============================================

  readonly activeSlide = signal(0);

  readonly destinoActivo = computed(
    () => this.destinosDestacados[this.activeSlide()]
  );


  seleccionarDestino(indice: number): void {

    if (
      indice < 0 ||
      indice >= this.destinosDestacados.length
    ) {
      return;
    }

    this.activeSlide.set(indice);

  }


  siguienteDestino(): void {

    const siguiente =
      (this.activeSlide() + 1) %
      this.destinosDestacados.length;

    this.activeSlide.set(siguiente);

  }


  anteriorDestino(): void {

    const anterior =
      (
        this.activeSlide() -
        1 +
        this.destinosDestacados.length
      ) % this.destinosDestacados.length;

    this.activeSlide.set(anterior);

  }


  // ============================================
  // CALENDARIO PERSONALIZADO
  // ============================================

  readonly calendarioAbierto = signal(false);

  readonly fechaSeleccionada = signal<Date | null>(null);

  readonly mesVisible = signal(
    new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      1
    )
  );


  readonly nombreMes = computed(() =>
    new Intl.DateTimeFormat('es-PE', {
      month: 'long',
      year: 'numeric'
    }).format(this.mesVisible())
  );


  readonly diasCalendario = computed(() => {

    const mes = this.mesVisible();

    const primerDia = new Date(
      mes.getFullYear(),
      mes.getMonth(),
      1
    );

    const ultimoDia = new Date(
      mes.getFullYear(),
      mes.getMonth() + 1,
      0
    );

    // La semana comienza el lunes
    const espacios = (primerDia.getDay() + 6) % 7;

    const dias: (Date | null)[] = [];

    for (let i = 0; i < espacios; i++) {
      dias.push(null);
    }

    for (
      let dia = 1;
      dia <= ultimoDia.getDate();
      dia++
    ) {
      dias.push(
        new Date(
          mes.getFullYear(),
          mes.getMonth(),
          dia
        )
      );
    }

    return dias;

  });


  readonly fechaTexto = computed(() => {

    const fecha = this.fechaSeleccionada();

    if (!fecha) {
      return 'Selecciona una fecha';
    }

    return new Intl.DateTimeFormat('es-PE', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(fecha);

  });


  cambiarMes(direccion: number): void {

    const actual = this.mesVisible();

    this.mesVisible.set(
      new Date(
        actual.getFullYear(),
        actual.getMonth() + direccion,
        1
      )
    );

  }


  mesAnteriorDeshabilitado(): boolean {

    const actual = new Date();

    actual.setDate(1);
    actual.setHours(0, 0, 0, 0);

    return this.mesVisible().getTime() <= actual.getTime();

  }


  esFechaPasada(fecha: Date): boolean {

    const hoy = new Date();

    hoy.setHours(0, 0, 0, 0);

    return fecha.getTime() < hoy.getTime();

  }


  seleccionarFecha(fecha: Date): void {

    if (this.esFechaPasada(fecha)) {
      return;
    }

    this.fechaSeleccionada.set(fecha);

    this.calendarioAbierto.set(false);

  }


  esFechaSeleccionada(fecha: Date): boolean {

    const seleccionada = this.fechaSeleccionada();

    return !!seleccionada &&
      seleccionada.getFullYear() === fecha.getFullYear() &&
      seleccionada.getMonth() === fecha.getMonth() &&
      seleccionada.getDate() === fecha.getDate();

  }


  // ============================================
  // SELECTOR DE PASAJEROS
  // ============================================

  readonly pasajerosAbierto = signal(false);

  readonly cantidadPasajeros = signal(2);


  aumentarPasajeros(): void {

    if (this.cantidadPasajeros() < 10) {

      this.cantidadPasajeros.update(
        cantidad => cantidad + 1
      );

    }

  }


  disminuirPasajeros(): void {

    if (this.cantidadPasajeros() > 1) {

      this.cantidadPasajeros.update(
        cantidad => cantidad - 1
      );

    }

  }


  readonly pasajerosTexto = computed(() => {

    const cantidad = this.cantidadPasajeros();

    return `${cantidad} ${
      cantidad === 1 ? 'pasajero' : 'pasajeros'
    }`;

  });


  // ============================================
  // INFORMACIÓN DEL HOME
  // ============================================

  readonly destinos = signal<DestinoResponse[]>([]);

  readonly tours = signal<TourResponse[]>([]);

  readonly paquetes = signal<PaqueteResponse[]>([]);

  readonly promociones = signal<PromocionResponse[]>([]);


  // ============================================
  // ESTADOS
  // ============================================

  readonly loading = signal(true);

  readonly errorMessage = signal('');


  // ============================================
  // INICIALIZACIÓN
  // ============================================

  ngOnInit(): void {

    this.cargarHome();

  }


  // ============================================
  // CARGAR INFORMACIÓN DEL HOME
  // ============================================

cargarHome(): void {
  this.loading.set(true);
  this.errorMessage.set('');

  forkJoin({
    destinos: this.destinoService.listarPublicos(),
    tours: this.tourService.listarPublicos(),
    paquetes: this.paqueteService.listarPublicos(),
    promociones: this.promocionService.listarVigentes()
  }).subscribe({
    next: response => {
      this.destinos.set(response.destinos.slice(0, 4));
      this.tours.set(response.tours.slice(0, 3));
      this.paquetes.set(response.paquetes.slice(0, 3));
      this.promociones.set(response.promociones.slice(0, 3));

      this.loading.set(false);
    },
    error: error => {
      console.error('Error cargando Home:', error);
      this.loading.set(false);
      this.errorMessage.set('No fue posible cargar las experiencias.');
    }
  });
}

}
