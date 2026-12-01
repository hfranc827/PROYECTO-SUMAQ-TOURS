
import { Component } from '@angular/core';

interface Experience {
  id: number;
  number: string;
  title: string;
  category: string;
  description: string;
  location: string;
  photoLabel: string;
  image: string;
  x: number;
  y: number;
  width: number;
  delay: number;
}

interface Purpose {
  number: string;
  label: string;
  title: string;
  description: string;
  iconPath: string;
}

interface Value {
  number: string;
  title: string;
  description: string;
  iconPath: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {

  // ==========================================
  // GALERÍA DE EXPERIENCIAS
  // ==========================================

  experiences: Experience[] = [
    {
      id: 1,
      number: '01',
      title: 'La magia de Machu Picchu',
      category: 'PATRIMONIO CULTURAL',
      description:
        'Descubre una de las maravillas más impresionantes del mundo y conecta con la historia de los antiguos incas.',
      location: 'Cusco, Perú',
      photoLabel: 'Machu Picchu',
      image: '/images/about/machu-picchu.png',
      x: 3,
      y: 8,
      width: 155,
      delay: 0
    },
    {
      id: 2,
      number: '02',
      title: 'Aventura en los Andes',
      category: 'NATURALEZA Y AVENTURA',
      description:
        'Explora paisajes extraordinarios, montañas imponentes y escenarios naturales que hacen único al Perú.',
      location: 'Cordillera de los Andes',
      photoLabel: 'Paisajes andinos',
      image: '/images/about/paisajes-andinos.png',
      x: 30,
      y: 2,
      width: 170,
      delay: 0.5
    },
    {
      id: 3,
      number: '03',
      title: 'Tradición y cultura',
      category: 'CULTURA PERUANA',
      description:
        'Conoce las tradiciones, expresiones culturales y costumbres que mantienen viva nuestra identidad.',
      location: 'Perú',
      photoLabel: 'Cultura peruana',
      image: '/images/about/cultura-peruana.png',
      x: 60,
      y: 4,
      width: 150,
      delay: 1
    },
    {
      id: 4,
      number: '04',
      title: 'Colores del Perú',
      category: 'EXPERIENCIAS AUTÉNTICAS',
      description:
        'Déjate sorprender por los colores, paisajes y la diversidad que hacen especial cada rincón del país.',
      location: 'Perú',
      photoLabel: 'Paisajes del Perú',
      image: '/images/about/paisajes-del-peru.png',
      x: 85,
      y: 13,
      width: 155,
      delay: 0.3
    },
    {
      id: 5,
      number: '05',
      title: 'Experiencias inolvidables',
      category: 'VIAJES Y EXPERIENCIAS',
      description:
        'Cada destino tiene algo especial que ofrecer. Queremos acompañarte a descubrirlo y crear recuerdos inolvidables.',
      location: 'Perú',
      photoLabel: 'Experiencias de viaje',
      image: '/images/about/experiencias-viaje.png',
      x: 3,
      y: 57,
      width: 165,
      delay: 0.8
    },
    {
      id: 6,
      number: '06',
      title: 'La belleza de la naturaleza',
      category: 'ECOTURISMO',
      description:
        'Conoce espacios naturales únicos y disfruta de la extraordinaria diversidad de paisajes de nuestro país.',
      location: 'Perú',
      photoLabel: 'Naturaleza',
      image: '/images/about/naturaleza.png',
      x: 30,
      y: 74,
      width: 160,
      delay: 1.2
    },
    {
      id: 7,
      number: '07',
      title: 'Aventura y exploración',
      category: 'TURISMO DE AVENTURA',
      description:
        'Descubre nuevos caminos, vive nuevas emociones y crea recuerdos en cada recorrido.',
      location: 'Perú',
      photoLabel: 'Aventura',
      image: '/images/about/aventura.png',
      x: 85,
      y: 59,
      width: 155,
      delay: 0.6
    },
    {
      id: 8,
      number: '08',
      title: 'Destinos que enamoran',
      category: 'TURISMO NACIONAL',
      description:
        'El Perú está lleno de lugares sorprendentes, culturas fascinantes y paisajes que esperan ser descubiertos.',
      location: 'Perú',
      photoLabel: 'Destinos turísticos',
      image: '/images/about/destinos-turisticos.png',
      x: 62,
      y: 75,
      width: 165,
      delay: 1.4
    }
  ];

  // ==========================================
  // EXPERIENCIA SELECCIONADA
  // ==========================================

  selectedExperience: Experience | null = null;

  selectExperience(experience: Experience): void {
    this.selectedExperience = experience;
  }

  clearSelection(): void {
    this.selectedExperience = null;
  }

  // ==========================================
  // NAVEGACIÓN Y SCROLL
  // ==========================================

  scrollToGallery(): void {
    document.getElementById('experiencias')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // ==========================================
  // MISIÓN Y VISIÓN
  // ==========================================

  purposes: Purpose[] = [
    {
      number: '01',
      label: 'MISIÓN',
      title: 'Nuestra misión',
      description:
        'Ofrecer experiencias turísticas que conecten a nuestros viajeros con los destinos, la cultura y la naturaleza del Perú, brindando una atención cercana y de calidad.',
      iconPath: 'M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.64 5.64l2.12 2.12 M16.24 16.24l2.12 2.12 M18.36 5.64l-2.12 2.12 M7.76 16.24l-2.12 2.12 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z'
    },
    {
      number: '02',
      label: 'VISIÓN',
      title: 'Nuestra visión',
      description:
        'Ser una agencia de viajes reconocida por crear experiencias memorables, promoviendo el turismo y mostrando la riqueza de los destinos del Perú.',
      iconPath: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z'
    }
  ];

  // ==========================================
  // VALORES
  // ==========================================

  values: Value[] = [
    {
      number: '01',
      title: 'Compromiso',
      description:
        'Trabajamos para ofrecer experiencias de calidad y cumplir con las expectativas de nuestros viajeros.',
      iconPath: 'M12 3 4 6v5c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6l-8-3Z M8 12l2.5 2.5L16 9'
    },
    {
      number: '02',
      title: 'Pasión',
      description:
        'Nos inspira descubrir el Perú y compartir la belleza de cada uno de sus destinos.',
      iconPath: 'M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 8.8 2.3Z'
    },
    {
      number: '03',
      title: 'Confianza',
      description:
        'Construimos relaciones transparentes y cercanas con cada persona que viaja con nosotros.',
      iconPath: 'M12 3 4 6v5c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6l-8-3Z M9 12l2 2 4-4'
    },
    {
      number: '04',
      title: 'Autenticidad',
      description:
        'Promovemos experiencias que permiten conocer y valorar la diversidad cultural de nuestro país.',
      iconPath: 'M3 19 9 5l4 9 3-5 5 10H3Z M9 5h.01'
    }
  ];
}
