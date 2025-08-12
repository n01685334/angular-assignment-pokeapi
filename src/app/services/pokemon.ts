import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';

export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    front_shiny: string;
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  height: number;
  weight: number;
}

export interface PokemonType {
  name: string;
  url: string;
}

export interface EvolutionChain {
  chain: {
    species: {
      name: string;
    };
    evolves_to: Array<{
      species: {
        name: string;
      };
      evolves_to: Array<{
        species: {
          name: string;
        };
      }>;
    }>;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) { }

  getPokemon(nameOrId: string): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${this.baseUrl}/pokemon/${nameOrId.toLowerCase()}`);
  }

  getPokemonTypes(): Observable<{ results: PokemonType[] }> {
    return this.http.get<{ results: PokemonType[] }>(`${this.baseUrl}/type`);
  }

  getEvolutionChain(pokemonId: number): Observable<EvolutionChain> {
    return this.http.get(`${this.baseUrl}/pokemon-species/${pokemonId}`).pipe(
      switchMap((species: any) =>
        this.http.get<EvolutionChain>(species.evolution_chain.url)
      )
    );
  }

  getRandomPokemon(): Observable<Pokemon[]> {
    const requests: Observable<Pokemon>[] = [];
    for (let i = 0; i < 6; i++) {
      const randomId = Math.floor(Math.random() * 1010) + 1;
      requests.push(this.getPokemon(randomId.toString()));
    }
    return new Observable(observer => {
      Promise.all(requests.map(req => req.toPromise()))
        .then(results => {
          observer.next(results as Pokemon[]);
          observer.complete();
        })
        .catch(error => observer.error(error));
    });
  }
}
