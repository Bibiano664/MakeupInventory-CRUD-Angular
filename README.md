# MakeupInventory

Proyecto CRUD responsive para inventario de maquillaje desarrollado con Angular y Tailwind CSS.

## Características

- Angular standalone components
- Tailwind CSS configurado con PostCSS
- Routing y navegación con layout principal
- Componentes reutilizables con Inputs y Outputs
- Servicios para CRUD de productos
- Servicio de movimientos de inventario
- Interfaces TypeScript para productos, usuarios y movimientos
- Diseño responsive para celular, tablet y escritorio
- Persistencia de productos en localStorage

## Estructura principal

```text
src/app
├── components
│   ├── confirm-dialog
│   ├── navbar
│   ├── product-card
│   ├── product-form
│   ├── search-bar
│   └── sidebar
├── interfaces
│   ├── movement.interface.ts
│   ├── product.interface.ts
│   └── user.interface.ts
├── layouts
│   └── main-layout
├── pages
│   ├── dashboard
│   ├── inventory
│   ├── login
│   ├── products
│   └── profile
└── services
    ├── auth.ts
    ├── inventory.ts
    └── product.ts
```

## Ejecutar el proyecto

```bash
npm install
npm start
```

Abrir en el navegador:

```text
http://localhost:4200
```

## Acceso de prueba

```text
Usuario: admin@makeupinventory.com
Contraseña: 123456
```
