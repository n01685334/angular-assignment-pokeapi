import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EvolutionChain, Pokemon, PokemonService } from '../../services/pokemon';

@Component({
  selector: 'app-pokemon-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form.html',
  styles: [`
    .form-container {
      max-width: 600px;
      margin: 0 auto;
      padding: 2rem;
    }
    .search-form {
      background: #f5f5f5;
      padding: 2rem;
      border-radius: 8px;
      margin-bottom: 2rem;
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: bold;
    }
    .form-group label input[type="checkbox"] {
      margin-right: 0.5rem;
      width: auto;
    }
    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
    .form-control:focus {
      outline: none;
      border-color: darkgreen;
    }
    .submit-btn {
      width: 100%;
      padding: 0.75rem;
      background-color: darkgreen;
      color: white;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
    }
    .submit-btn:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }
    .error-message {
      color: red;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    .error {
      color: red;
      padding: 1rem;
      background-color: #ffebee;
      border-radius: 4px;
      margin-bottom: 1rem;
    }
    .result-container {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .pokemon-result {
      display: flex;
      align-items: center;
      gap: 2rem;
      margin-bottom: 2rem;
    }
    .pokemon-result img {
      width: 150px;
      height: 150px;
    }
    .pokemon-info h4 {
      margin: 0 0 1rem 0;
      font-size: 1.5rem;
    }
    .types {
      margin-top: 1rem;
    }
    .type-badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      background-color: #e0e0e0;
      border-radius: 12px;
      font-size: 0.875rem;
      margin-right: 0.5rem;
    }
    .evolution-container {
      border-top: 1px solid #ddd;
      padding-top: 2rem;
    }
    .evolution-chain {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      margin-top: 1rem;
    }
    .evolution-stage {
      padding: 0.5rem 1rem;
      background-color: #f0f0f0;
      border-radius: 20px;
      border: 2px solid #ddd;
    }
    .pokemon-name {
      font-weight: bold;
    }
    .evolution-arrow {
      font-size: 1.5rem;
      color: #666;
    }
  `]
})
export class Form implements OnInit {
  searchForm: FormGroup;
  searchResult: Pokemon | null = null;
  evolutionChain: EvolutionChain | null = null;
  loading = false;
  error = '';
  showShiny = false;

  constructor(
    private fb: FormBuilder,
    private pokemonService: PokemonService
  ) {
    this.searchForm = this.fb.group({
      pokemonName: ['', [Validators.required, Validators.minLength(1)]],
      showShiny: [false],
      includeEvolution: [false]
    });
  }

  ngOnInit() { }

  get currentSprite(): string {
    if (!this.searchResult) return '';
    return this.showShiny ?
      this.searchResult.sprites.front_shiny :
      this.searchResult.sprites.front_default;
  }

  onSubmit() {
    if (this.searchForm.valid) {
      this.loading = true;
      this.error = '';
      this.searchResult = null;
      this.evolutionChain = null;

      const formData = this.searchForm.value;
      const pokemonName = formData.pokemonName.trim();
      this.showShiny = formData.showShiny;

      this.pokemonService.getPokemon(pokemonName).subscribe({
        next: (pokemon) => {
          this.searchResult = pokemon;

          if (formData.includeEvolution) {
            this.loadEvolutionChain(pokemon.id);
          }

          this.loading = false;
        },
        error: (err) => {
          this.error = 'Pokemon not found. Please check the name or ID and try again.';
          this.loading = false;
        }
      });
    }
  }

  loadEvolutionChain(pokemonId: number) {
    this.pokemonService.getEvolutionChain(pokemonId).subscribe({
      next: (evolutionData) => {
        this.evolutionChain = evolutionData;
      },
      error: (err) => {
        console.error('Failed to load evolution chain', err);
      }
    });
  }
}
