# To-Do List App (React + Bootstrap)

## Descripción

Aplicación web desarrollada en React para la gestión de tareas (Tasks) y metas personales (Goals).

La aplicación permite:

* Agregar tareas y metas
* Visualizar tareas y metas en tiempo real
* Eliminar tareas y metas
* Agregar nombre, descripción y fecha límite
* Persistencia de datos mediante conexión con backend y MongoDB Atlas

El frontend se encuentra integrado con un backend desarrollado en Node.js + Express, utilizando Redux Toolkit y Axios para la comunicación con la API.

---

## Tecnologías utilizadas

* React
* Redux Toolkit
* React Redux
* Axios
* React Bootstrap
* CSS
* Node.js (Backend integrado)
* Express.js
* MongoDB Atlas
* Visual Studio Code

---

## Instalación y ejecución

1. Clonar el repositorio:

```
git clone https://github.com/chrisorellana960/To-Do-List-APP.git
```

2. Entrar a la carpeta del proyecto:

```
cd To-Do-List-APP
```

3. Instalar dependencias:

```
npm install
```

4. Ejecutar el proyecto:

```
npm start
```

5. El servidor corréra en:

```
http://localhost:3000
```

## Características

* Diseño responsive
* Formulario para agregar tareas
* Visualización de tareas en tarjetas
* Conexión con backend mediante Axios
* Persistencia de datos con MongoDB Atlas
* Actualización en tiempo real
* Manejo de estado global con Redux Toolkit

## Dependencias necesarias

* Node.js (versión LTS)
* npm (incluido con Node.js)
* react
* react-dom
* react-redux
* @reduxjs/toolkit
* axios
* react-bootstrap
* bootstrap

## Demo en Playcode

[Ver proyecto aquí](https://playcode.io/react-playground--019d9dc1-bc7f-754b-9970-70922c4c38a9)

# SEMANA 1

Se desarrolló la interfaz gráfica inicial de la aplicación utilizando React y React Bootstrap, permitiendo visualizar tareas mediante tarjetas y agregar nuevas tareas desde un formulario responsive.

- Diseño responsive
- Formulario para agregar tareas
- Visualización de tareas en tarjetas
- Uso de React Bootstrap
- Estilos personalizados con CSS

---

# SEMANA 2

Se implementó Redux Toolkit para el manejo del estado global, permitiendo agregar y eliminar tareas dinámamente. Se utilizó Redux DevTools para verificar el flujo de acciones y cambios de estado.

- Agregar tareas
- Eliminar tareas
- Manejo de estado con Redux Toolkit
- Visualización en tiempo real

---

# SEMANA 6

Se realizó la integración completa entre el frontend y el backend, permitiendo almacenar tareas y metas en MongoDB Atlas mediante peticiones HTTP utilizando Axios y Redux Toolkit.

- Integración completa frontend + backend
- Persistencia de datos con MongoDB Atlas
- Comunicación mediante Axios
- Implementación de Tasks y Goals
- Agregar y eliminar datos en tiempo real
- Uso de AsyncThunk
- Manejo de estado global con Redux Toolkit
- Diseño responsive con React Bootstrap

