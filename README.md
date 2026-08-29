# 📱 Pokédex Interactiva

Una Pokédex interactiva construida con **HTML, CSS y JavaScript puro (Vanilla JavaScript)**, inspirada en el diseño clásico del dispositivo rojo de la franquicia Pokémon.

Permite consultar cualquier Pokémon en tiempo real utilizando la [PokéAPI](https://pokeapi.co/), mostrando información detallada, estadísticas, habilidades, movimientos, cadena de evolución, debilidades por tipo y un comparador de Pokémon cara a cara.

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![PokéAPI](https://img.shields.io/badge/Pok%C3%A9API-Data-red?style=flat)

---

## 🌐 Demo

🔗 [Ver Pokédex Interactiva](https://limonav.github.io/pokemon-api/)

---

## 🚀 Características

- 🔍 **Búsqueda en tiempo real** de cualquier Pokémon por nombre, consumiendo la PokéAPI.

- 🗂️ **Ficha con pestañas**: Resumen, Habilidades, Movimientos, Evolución y Comparar.

- 📊 **Barras de estadísticas base**: HP, Ataque, Defensa, Ataque Especial, Defensa Especial y Velocidad.

- 🧬 **Cadena de evolución dinámica**, incluyendo ramificaciones como las evoluciones de Eevee, mostrando sprites y métodos de evolución traducidos a texto legible como nivel, piedra, felicidad, intercambio, etc.

- 🛡️ **Cálculo automático de debilidades, resistencias e inmunidades** según el o los tipos del Pokémon, combinando las relaciones de daño proporcionadas por la PokéAPI.

- ⚔️ **Comparador 1 vs 1**: enfrenta al Pokémon seleccionado contra otro Pokémon y compara sus estadísticas, mostrando qué Pokémon obtiene ventaja en cada stat, además de sus totales, altura y peso.

- 🕘 **Historial de búsquedas** en un panel lateral, permitiendo acceder rápidamente a Pokémon consultados anteriormente. El historial se reinicia al recargar la página, por diseño.

- 🎨 **Diseño temático retro** inspirado en una Pokédex clásica, con badges de colores según el tipo de Pokémon.

- ♿ **Accesibilidad básica** mediante atributos como `aria-live`, `role="tab"`, `aria-selected` y etiquetas asociadas a los campos de entrada.

---

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| **HTML5** | Estructura semántica de la aplicación |
| **CSS3** | Estilos, layout y diseño visual retro |
| **JavaScript (Vanilla ES6+)** | Lógica, consumo de API, renderizado dinámico del DOM y funcionalidades |
| **PokéAPI** | Fuente de datos de Pokémon, especies, evoluciones y tipos |

El proyecto no requiere frameworks, build tools ni dependencias externas. Es una aplicación desarrollada con **JavaScript nativo**.

---

## 📂 Estructura del proyecto

```text
├── index.html    # Estructura y layout de la Pokédex
├── style.css     # Estilos y tema visual
└── script.js     # Lógica, consumo de API y funcionalidades
```

---

## ▶️ Cómo ejecutarlo localmente

No necesitas instalar dependencias.

### 1. Clonar el repositorio

```bash
git clone https://github.com/LimonAv/pokemon-api.git
```

### 2. Entrar al proyecto

```bash
cd pokemon-api
```

### 3. Ejecutar

Puedes abrir directamente `index.html` en tu navegador.

También puedes utilizar **Live Server** en Visual Studio Code para ejecutar el proyecto y obtener recarga automática durante el desarrollo.

---

## 🔌 API utilizada

Este proyecto utiliza los siguientes endpoints públicos de [PokéAPI](https://pokeapi.co/docs/v2):

- `GET /pokemon/{name}` — datos base, tipos, estadísticas, habilidades, movimientos y sprites.

- `GET /pokemon-species/{name}` — información de la especie y referencia a su cadena de evolución.

- `GET /evolution-chain/{id}` — árbol completo de evolución.

- `GET /type/{name}` — relaciones de daño utilizadas para calcular debilidades, resistencias e inmunidades.

---

## 💡 Aprendizajes y retos técnicos

- Manejo de **peticiones asíncronas encadenadas y en paralelo** mediante `async/await` y `Promise.all`.

- Resolución de **cadenas de evolución con ramificaciones**, incluyendo diferentes métodos y condiciones de evolución.

- Implementación de un **sistema de cálculo de multiplicadores de daño combinados** para Pokémon de uno o dos tipos.

- Construcción de una **interfaz basada en pestañas**, con actualización dinámica del contenido mediante JavaScript.

- Implementación de **accesibilidad básica** mediante atributos ARIA.

- Uso de **`Map` como caché en memoria** para evitar llamadas repetidas a la API al reutilizar sprites previamente consultados.

- Manipulación dinámica del **DOM** para construir las diferentes secciones de información de cada Pokémon.

---

## 📌 Posibles mejoras futuras

- [ ] Persistir el historial de búsquedas mediante `localStorage`.

- [ ] Agregar animaciones de transición entre pestañas.

- [ ] Implementar modo oscuro / claro.

- [ ] Permitir búsquedas por número de Pokédex además del nombre.

- [ ] Agregar paginación o un listado inicial de Pokémon.

- [ ] Agregar filtros por tipo de Pokémon.

- [ ] Implementar favoritos utilizando `localStorage`.

---

## 👤 Autor

**José Manuel Limón Ávila**

Desarrollador Java Full Stack Jr. e Ingeniero en Sistemas Automotrices.

[GitHub](https://github.com/LimonAv) · [LinkedIn](https://www.linkedin.com/in/joselimonav/) · [Portafolio](https://limonav.github.io/Creacion-de-Portafilio/)

---

## 📄 Licencia

Este proyecto está bajo la licencia [MIT](LICENSE).

Los datos e imágenes relacionados con Pokémon pertenecen a sus respectivos propietarios, incluyendo Nintendo, Game Freak y The Pokémon Company. Este proyecto utiliza la [PokéAPI](https://pokeapi.co/) con fines educativos y de demostración.

---

⭐ Si te resulta interesante el proyecto, considera darle una estrella al repositorio.
