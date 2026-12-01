# Plataforma de conservación y aprendizaje de la lengua Ngigua

Autores:

- Daniel Peña Cruz
- Javier Atlixqueño Barcenas
- Omar Reyres Gonzales
- Emanuel Juarez Moreno

## Introducción

El ngigua, también conocida como popoloca, es una lengua indígena perteneciente a la familia lingüistica otomangue, considerada una de las más grandes en México. Esta lengua es hablada en diversads comunidades del sur del estado de Puebla, como San Marcos Tlacoyalco y San José Buenavista. Durante muchos años los hablantes del ngigua sufrieron discriminación que los llevaron a abandonar la lengua y dejar de eseñarla. Hoy, el ngigua se encuentra en un proceso de revitalización, por lo que es importante buscar nuevas formas de apoyar su aprendizaje, consulta y uso, especialmente entre las nuevas generaciones. En este contexto, las herramientas digitales pueden ofrecer un espacio adicional de contacto cotidiano con la lengua.

## Objetivo

Este trabajo presenta una plataforma web de aprendizaje del ngigua que reúne un traductor bidireccional entre ngigua y español, un vocabulario presentado en fichas y juegos para practicar. El objetivo general es desarrollar una plataforma web que apoye el aprendizaje, la consulta y el uso del ngigua.

Los objetivos específicos son:

1. Definir y poblar la base de vocabulario con una estructura común.
2. Implementar los módulos de traductor, vocabulario y juegos para el usuario.
3. Desarrollar un panel de administración para gestionar los datos y consultar estadísticas de uso.

## Estructura del proyecto

```bash
.
├── docs
├── public
│   └── img
└── src
    ├── components
    │   ├── admin
    │   │   ├── BarraLateralAdmin
    │   │   ├── FormularioLogin
    │   │   ├── FormularioPalabra
    │   │   ├── PanelDiccionario
    │   │   ├── PanelEstadisticas
    │   │   ├── RutaProtegida
    │   │   ├── TablaPalabras
    │   │   └── TarjetaEstadistica
    │   ├── Diseno
    │   ├── Ficha
    │   ├── Glosario
    │   ├── Juegos
    │   │   ├── Ahorcado
    │   │   └── Memorama
    │   └── Traductor
    ├── data
    ├── logic
    ├── pages
    └── styles
```

## Declaración de uso de IA

La declaración de uso de IA puede ser encontrada en `./docs/99-uso-de-IA.md`.

## Licencia

[![License: CC BY-NC-ND 4.0](https://img.shields.io/badge/License-CC_BY--NC--ND_4.0-lightgrey.svg)](LICENSE)

Esta obra está bajo una [Licencia Creative Commons Atribución-NoComercial-SinDerivadas 4.0 Internacional](LICENSE).
