# Ruleta del Saber Matemático 🎯

Una aplicación web interactiva estilo "Arcade" diseñada para la evaluación lúdica y dinámica de estudiantes de matemáticas (1° y 2° Año). Reemplaza las evaluaciones tradicionales por un juego de ruleta con límite de tiempo, puntajes y diferentes categorías de preguntas.

## ✨ Características Principales

* **Selección Dinámica de Año y Unidades**: Configura la partida eligiendo si evaluarás a estudiantes de 1° o 2° Año, filtrando automáticamente las unidades correspondientes (Ej: Números Naturales, Divisibilidad, Números Enteros, Racionales).
* **Ruleta Física Animada (HTML5 Canvas)**: Ruleta interactiva que sortea entre 5 categorías distintas de evaluación:
  * 📘 *Definición al hilo*
  * 🤔 *Verdadero o Falso*
  * ⚡ *Cálculo rápido*
  * 🧠 *Elige tu estrategia*
  * 🃏 *Comodín (Explicáselo a un compañero)*
* **Temporizador Visual Tensional**: Anillo de tiempo circular de 60 segundos que cambia de color y emite alertas sonoras conforme se acaba el tiempo.
* **Gestor de Base de Datos Integrado (CRUD)**: Un panel de administración interno que permite a los docentes:
  * Agregar, editar o eliminar preguntas personalizadas.
  * Filtrar preguntas por Año, Unidad o Categoría.
  * Autoguardado automático en el navegador (`localStorage`).
* **Importar / Exportar Datos**: Permite descargar toda tu base de datos de preguntas como un archivo `.json` para compartirla con otros docentes o importarla en otras computadoras.
* **Sistema de Efectos Sonoros (Web Audio API)**: Sonidos sintetizados dinámicamente para giros de ruleta, alarmas de tiempo, éxito y error. Incluye botón de silenciamiento.
* **Modo Pantalla Completa**: Ideal para proyectar en pantallas o pizarras digitales dentro del aula.

## 🚀 Cómo usar el proyecto

Este proyecto está construido íntegramente con tecnologías web nativas (**HTML, CSS y JavaScript Vanilla**), por lo que **no requiere instalación, servidores ni dependencias**.

1. Clona o descarga este repositorio en tu computadora.
2. Haz doble clic sobre el archivo `index.html` para abrirlo en tu navegador web de preferencia (recomendado Google Chrome, Firefox o Edge).
3. Selecciona el año, las unidades a evaluar y haz clic en "Comenzar Juego".

## 🛠 Tecnologías Utilizadas

* **HTML5**: Estructura semántica del DOM.
* **CSS3**: Diseño responsivo, tema oscuro ("dark arcade"), flexbox, CSS grid, animaciones de fotogramas clave y diseño glassmorphism.
* **JavaScript (Vanilla)**: Lógica del estado del juego, filtrado dinámico de arreglos, manejo del DOM, Canvas API para dibujo y Web Audio API para generación de sonidos.

## 📂 Estructura de Archivos

* `index.html`: Estructura principal y maquetado de las 3 vistas principales (Configuración, Juego, Administrador).
* `styles.css`: Estilos visuales, paleta de colores de neón, tipografías importadas de Google Fonts y animaciones.
* `app.js`: Motor principal del juego, físicas del canvas, temporizadores, lógica de importación/exportación y renderizado dinámico.
* `questions.js`: Base de datos predeterminada (JSON/Array de objetos) con el catálogo oficial de preguntas precargadas.

## 🤝 Contribuciones y Modificaciones

Si deseas añadir tus propias preguntas, puedes hacerlo directamente desde el botón **"Administrar Preguntas"** en la aplicación web, o bien modificando directamente el archivo `questions.js` si prefieres editarlas masivamente en el código.

## ✒️ Autoría y Licencia

**Desarrollado por:** Micaela L. Ruggeri

Este proyecto se distribuye bajo la **Licencia MIT**. Eres libre de utilizar, modificar y distribuir este software, siempre y cuando se incluya el aviso de copyright y la licencia original. Para más detalles, revisa el archivo `LICENSE` incluido en este repositorio.
