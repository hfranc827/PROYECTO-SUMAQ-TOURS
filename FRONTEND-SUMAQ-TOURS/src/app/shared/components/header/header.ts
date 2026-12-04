
import {
  Component,
  inject,
  HostListener,
  OnInit,
  OnDestroy
} from '@angular/core';

import {
  Router,
  RouterLink,
  RouterLinkActive,
  NavigationEnd
} from '@angular/router';

import { filter, Subscription } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatButtonModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit, OnDestroy {

  private readonly auth = inject(Auth);
  private readonly router = inject(Router);

  private routerSubscription?: Subscription;

  isHome = false;
  isAuthPage = false;
  isScrolled = false;
  menuAbierto = false;
  perfilMenuAbierto = false;

togglePerfilMenu(): void {
  this.perfilMenuAbierto = !this.perfilMenuAbierto;
}

cerrarPerfilMenu(): void {
  this.perfilMenuAbierto = false;
  this.cerrarMenu();
}

  ngOnInit(): void {
    this.actualizarEstadoRuta();

    this.routerSubscription = this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe(() => {
        this.actualizarEstadoRuta();
        this.cerrarMenu();
      });
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled = this.isHome && window.scrollY > 80;
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    if (window.innerWidth > 900) {
      this.cerrarMenu();
    }
  }

 private actualizarEstadoRuta(): void {
  const rutaActual = this.router.url
    .split('?')[0]
    .split('#')[0];

  this.isHome = rutaActual === '/';

  this.isAuthPage = [
    '/login',
    '/registro'
  ].includes(rutaActual);

  this.isScrolled = this.isHome && window.scrollY > 80;
}

  toggleMenu(): void {
    this.menuAbierto = !this.menuAbierto;
  }

  cerrarMenu(): void {
    this.menuAbierto = false;
  }

  isAuthenticated(): boolean {
    return this.auth.isAuthenticated();
  }

  getEmail(): string | null {
    return this.auth.getEmail();
  }

  getRole(): string | null {
    return this.auth.getRole();
  }

  getUserLabel(): string {
    switch (this.getRole()) {
      case 'ROLE_ADMIN':
        return 'Administrador';

      case 'ROLE_CLIENTE':
        return 'Mi cuenta';

      case 'ROLE_ASESOR':
        return 'Asesor';

      default:
        return 'Mi cuenta';
    }
  }

  logout(): void {
    this.auth.logout().subscribe({
      next: () => {
        this.cerrarMenu();
        this.router.navigate(['/login']);
      },
      error: () => {
        this.cerrarMenu();
        this.router.navigate(['/login']);
      }
    });
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
  }
}
