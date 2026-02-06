# Prueba Técnica – Next.js

Este proyecto corresponde a una prueba técnica desarrollada con **Next.js**, **TypeScript** y **Tailwind CSS**.  
Consiste en una aplicación web sencilla que consume la API pública **jsonplaceholder** e implementa un **CRUD completo de posts**, siguiendo una arquitectura de componentes basada en **Atomic Design**.

## 🚀 Tecnologías utilizadas

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- API pública jsonplaceholder

## 📦 Funcionalidades

- Listado de posts (GET)
- Creación de nuevos posts (POST)
- Edición de posts existentes (PATCH)
- Eliminación de posts (DELETE)
- Interfaz responsive
- Estructura de componentes basada en Atomic Design:
  - Atoms
  - Molecules
  - Organisms

## ▶️ Cómo ejecutar el proyecto

### 1) Instalar dependencias

```bash
npm install
```

### 2) Ejecutar el servidor de desarrollo

```bash
npm run dev
```

### 3) Abrir la aplicación

http://localhost:3000

## 📝 Notas

La API **jsonplaceholder** no persiste la información.

Las operaciones de crear, editar y eliminar posts se reflejan mediante estado local en la aplicación.
