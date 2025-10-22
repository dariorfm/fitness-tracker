# Aplicación de Seguimiento Fitness

Una aplicación web para registrar y seguir tu progreso en fitness, nutrición y entrenamiento.

## Características

- Registro de entrenamientos con detalles de ejercicios
- Seguimiento de nutrición diaria
- Evaluación de progreso físico
- Interfaz web intuitiva

## Instalación Local

1. Asegúrate de tener Node.js instalado en tu sistema
2. Clona este repositorio
3. Navega al directorio de la aplicación
4. Instala las dependencias:

```bash
npm install
```

5. Inicia la aplicación:

```bash
npm start
```

La aplicación estará disponible en `http://localhost:3000`

## Despliegue en Internet

Esta aplicación está configurada para desplegarse en plataformas como Heroku o Railway.

### En Heroku:

1. Crea una cuenta en Heroku
2. Instala el CLI de Heroku
3. Inicia sesión:

```bash
heroku login
```

4. Crea una nueva aplicación:

```bash
heroku create nombre-de-tu-app
```

5. Despliega la aplicación:

```bash
git push heroku main
```

### En Railway:

1. Crea una cuenta en Railway
2. Conecta tu repositorio de GitHub
3. Selecciona los archivos adecuados
4. Despliega la aplicación

### Variables de Entorno

La aplicación requiere las siguientes variables de entorno:

- `SESSION_SECRET`: Una cadena segura para las sesiones
- `NODE_ENV`: production para entornos de producción
- `PORT`: Puerto en el que correrá la aplicación (establecido por el proveedor de hosting)

## Estructura del Proyecto

- `app.js/server.js`: Punto de entrada de la aplicación
- `routes/`: Definiciones de rutas para cada sección
- `models/`: Lógica de base de datos
- `views/`: Plantillas EJS
- `public/`: Archivos estáticos (CSS, imágenes, etc.)

## Tecnologías Utilizadas

- Node.js
- Express.js
- SQLite
- EJS (Embedded JavaScript templates)
- HTML/CSS/JavaScript