import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import {
  IonContent, IonFab, IonFabButton, IonIcon, IonCard,
  IonCardHeader, IonCardTitle, IonCardContent, IonGrid,
  IonRow, IonCol, IonImg, IonText, IonProgressBar, IonSpinner
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { close } from 'ionicons/icons';

import { Pokemon } from '../../services/pokemon';
import { IPokemon } from '../../models/pokemon.model';
import { GetStatPipe } from '../../pipes/get-stat-pipe';

@Component({
  selector: 'app-detail-pokemon',
  templateUrl: './detail-pokemon.page.html',
  styleUrls: ['./detail-pokemon.page.scss'],
  imports: [
    IonContent, IonFab, IonFabButton, IonIcon, IonCard,
    IonCardHeader, IonCardTitle, IonCardContent, IonGrid,
    IonRow, IonCol, IonImg, IonText, IonProgressBar, IonSpinner,
    CommonModule, RouterModule, GetStatPipe
  ],
})
export class DetailPokemonPage implements OnInit {
  private route = inject(ActivatedRoute);
  private pokemonService = inject(Pokemon);

  public pokemon = signal<IPokemon | null>(null);
  public loading = signal<boolean>(true);
  public error = signal<string>('');

  constructor() {
    addIcons({ close });
  }

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      this.loading.set(true);
      this.error.set('');
      this.pokemon.set(null);

      if (!Number.isInteger(id) || id <= 0) {
        this.loading.set(false);
        this.error.set('El Pokémon solicitado no es válido.');
        return;
      }

      this.pokemonService.getPokemon(id)
        .then((data) => this.pokemon.set(data))
        .catch((error) => {
          console.error('Error al cargar el Pokémon:', error);
          this.error.set('No se pudo cargar el Pokémon. Revisa tu conexión.');
        })
        .finally(() => this.loading.set(false));
    });
  }
}
