 # Car dealship
<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>


## Tecnologías

- NestJS (v11)
- TypeScript
- class-validator + class-transformer
- UUID para ids



## Instalación

1. Clona el repositorio
2. Instala dependencias:

```powershell
npm install
```

## Scripts útiles

Los scripts disponibles en `package.json`:

- `npm run start` - Inicia la app en modo producción
- `npm run start:dev` - Inicia con watch (desarrollo)
- `npm run start:debug` - Inicia en modo debug
- `npm run build` - Compila TypeScript
- `npm run lint` - Ejecuta eslint y arregla problemas
- `npm run test` - Ejecuta tests (jest)
- `npm run test:e2e` - Ejecuta tests end-to-end

Ejemplo (PowerShell):

```powershell
npm run start:dev
```


Poblar datos de ejemplo (seed):

```powershell
curl http://localhost:3000/seed
```

## Validación y respuestas de error

La aplicación usa una tubería global de validación (ValidationPipe) con las opciones:

- `whitelist: true` — elimina propiedades no declaradas en los DTOs
- `forbidNonWhitelisted: true` — rechaza requests que contengan propiedades extras

Por tanto, los bodies deben ajustarse a los DTOs:

- `CreateBrandDto` => { name: string }
- `CreateCarDto` => { brand: string, model: string }







