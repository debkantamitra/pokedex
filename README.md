# Pokedex (Expo + React Native)
A simple Pokédex app built with Expo + React Native using `expo-router` (file-based routing). It fetches Pokémon data from the public PokeAPI.

## Features
- List the first 20 Pokémon (name, primary type, front/back sprites)
- Tap a Pokémon to open a details screen (sheet / formSheet presentation)

## Screens / routes
- `app/index.tsx`: Home screen that fetches and renders the Pokémon list
- `app/details.tsx`: Details screen (currently shows the Pokémon name from the route param)
- `app/_layout.tsx`: Stack navigation setup

## Tech stack
- Expo SDK (see `package.json`)
- React Native + React
- `expo-router` for navigation

## Getting started
### Prerequisites
- Node.js + npm
- Xcode (for iOS Simulator) and/or Android Studio (for Android Emulator), or Expo Go on a physical device

### Install
```bash
npm install
```

### Run
```bash
npm run start
```

Convenience scripts:
```bash
npm run ios
npm run android
npm run web
```

### Lint
```bash
npm run lint
```

## Notes
- Data comes from PokeAPI (`https://pokeapi.co/`). The home screen fetches the list endpoint and then fetches per-Pokémon details to get sprites and types.
- If you want more Pokémon, update the `limit` query param in `app/index.tsx`.
