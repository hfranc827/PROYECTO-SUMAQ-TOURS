
import {
  Component,
  input
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  RouterLink
} from '@angular/router';

import {
  MatButtonModule
} from '@angular/material/button';

import {
  MatCardModule
} from '@angular/material/card';

import {
  MatIconModule
} from '@angular/material/icon';

import {
  PromocionResponse
} from '../../models/promocion.model';


@Component({
  selector: 'app-promocion-card',

  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],

  templateUrl: './promocion-card.html',
  styleUrl: './promocion-card.scss'
})
export class PromocionCard {

  readonly promocion =
    input.required<PromocionResponse>();

}
