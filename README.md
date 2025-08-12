# AngularPokemonApp

## James Chard N01685334 

## Deployment (password protected):

URL: https://n01685534-angular-assignment.netlify.app/
Password: n01685334

![alt text](image.png)

### Pages

1. Homepage - simple landing page with buttons linking to the API Data pgae and the Search page. 
2. API Data - loads 6 random pokemon from the [Pokemon API](https://pokeapi.co/docs/v2) and displays basic info.
3. A search form to search for individual pokemon via Pokemon API. 

![alt text](image-1.png)

### Architecture

- a pokemon service / http client was created to handle requests to the pokeApi
- angular reactive form was used for user input validation on the search form. 
- rxJS observables were used to subscribe to the async promises that fetch data

### Challenges/Learnings

- using rxJS `switchMap` to chain requests
- migrating from angular 19 to 20 (had some issues with zone.js dependency)


### Dev info

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.5.

### Development server

To start a local development server, run:

```bash
ng serve
```
