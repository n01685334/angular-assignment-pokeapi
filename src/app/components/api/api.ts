import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Pokemon, PokemonService } from '../../services/pokemon';

@Component({
  selector: 'app-api-data',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './api.html',
  styles: [`
    .api-data-container {
      padding: 1rem;
    }
    .refresh-btn {
      padding: 0.75rem 1.5rem;
      background-color: #4caf50;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      margin-bottom: 2rem;
    }
    .refresh-btn:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }
    .pokemon-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.5rem;
    }
    .pokemon-card {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 1rem;
      text-align: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .pokemon-card img {
      width: 96px;
      height: 96px;
    }
    .types {
      margin-top: 0.5rem;
    }
    .type-badge {
      display: inline-block;
      padding: 0.25rem 0.5rem;
      background-color: #e0e0e0;
      border-radius: 12px;
      font-size: 0.8rem;
      margin: 0.125rem;
    }
    .error {
      color: red;
      padding: 1rem;
      background-color: #ffebee;
      border-radius: 4px;
      margin-bottom: 1rem;
    }
  `]
})
export class Api implements OnInit {
  pokemon: Pokemon[] = [];
  loading = false;
  error = '';

  constructor(private pokemonService: PokemonService) { }

  ngOnInit() {
    this.loadRandomPokemon();
  }

  loadRandomPokemon() {
    this.loading = true;
    this.error = '';

    this.pokemonService.getRandomPokemon().subscribe({
      next: (data) => {
        this.pokemon = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load Pokemon data';
        this.loading = false;
      }
    });
  }
}
