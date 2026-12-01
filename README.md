# La Casa de Asterión — TP Final Parte 3

Sitio web del trabajo final de **Programación para medios interactivos orientada a las tecnologías web** (2026).

**Autor:** Mateo Lospice

## Estética

El sitio sigue la línea visual de los juegos: oscura, de piedra y laberinto, con acentos dorados y tipografía clásica / medieval, coherente con la atmósfera del cuento de Borges y el mito del Minotauro.

## Contenido

- **Inicio** (`index.html`) — Presentación + acceso a los juegos
- **El Proyecto** (`proyecto.html`) — Temática, proceso de producción y equipo
- **Extras** (`extras.html`) — Minijuegos del laberinto
- **Jugar** (`juegos.html`) — Aventura gráfica y videojuego embebidos y jugables

## Juegos incluidos

### 1. Aventura Gráfica — *La Casa de Asterión*
Carpeta: `/aventura`  
Narrativa interactiva con decisiones, ilustraciones, tipografía propia (Grenze) y sonido.

### 2. Videojuego — *La Carga de Asterión*
Carpeta: `/juego`  
Juego de acción/supervivencia: esquivá obstáculos, sobreviví 20 segundos.

## Cómo publicar en GitHub Pages

1. Creá un repositorio nuevo en GitHub.
2. Subí **todo el contenido** de esta carpeta a la raíz del repositorio.
3. Settings → Pages → Source: rama `main`, carpeta `/ (root)`.
4. La URL será: `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`

## Estructura

```
/
├── index.html
├── proyecto.html
├── juegos.html
├── css/styles.css
├── assets/            ← imágenes del juego usadas en el sitio
├── aventura/          ← juego 1 completo
├── juego/             ← juego 2 completo
└── README.md
```

## Requisitos técnicos cumplidos

- Framework: Bootstrap 5
- Mínimo 3 páginas / secciones
- Tratamiento gráfico e interactivo acorde a la temática (estética medieval / laberinto de los juegos)
- Acceso directo a la Aventura Gráfica y al videojuego (p5.js)

---
2026
