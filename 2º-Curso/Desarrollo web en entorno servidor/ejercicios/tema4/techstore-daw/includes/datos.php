<?php
// TODO (UT3): Definir el array asociativo multidimensional $usuarios_base
// Debe contener: 'admin' (clave '1234', rol 'admin'), 'usuario' (clave '1234', rol 'cliente') y 'editor' (clave '1234', rol 'cliente')
$usuarios_base = [
    'admin' => [
        'clave' => '1234',
        'rol' => 'admin',
        'nombre' => 'Administrador'
    ],
    'usuario' => [
        'clave' => '1234',
        'rol' => 'cliente',
        'nombre' => 'Cliente 1'
    ],
    'editor' => [
        'clave' => '1234',
        'rol' => 'cliente',
        'nombre' => 'Cliente 2'
    ]
];

// TODO (UT3): Definir el array multidimensional $catalogo_base indexado por ID ('P01', 'P02', ...)
// Campos por producto: 'nombre', 'categoria' ('Procesadores', 'Graficas', 'Perifericos'), 'precio' (float), 'stock' (int)
$catalogo_base = [
    'P01' => [
        'nombre' => 'AMD Ryzen 7 7800X3D',
        'categoria' => 'Procesadores',
        'precio' => 369.90,
        'stock' => 10
    ],
    'P02' => [
        'nombre' => 'Intel Core i5-14600K',
        'categoria' => 'Procesadores',
        'precio' => 289.50,
        'stock' => 8
    ],
    'P03' => [
        'nombre' => 'NVIDIA GeForce RTX 4070 Super',
        'categoria' => 'Graficas',
        'precio' => 599.00,
        'stock' => 5
    ],
    'P04' => [
        'nombre' => 'AMD Radeon RX 7800 XT',
        'categoria' => 'Graficas',
        'precio' => 489.99,
        'stock' => 6
    ],
    'P05' => [
        'nombre' => 'Teclado Mecánico Logitech G Pro',
        'categoria' => 'Perifericos',
        'precio' => 119.95,
        'stock' => 15
    ],
    'P06' => [
        'nombre' => 'Ratón Gaming Razer DeathAdder V3',
        'categoria' => 'Perifericos',
        'precio' => 69.90,
        'stock' => 20
    ]
];

// TODO (UT3/UT4): Definir array asociativo $textos para soporte multi-idioma ('es' y 'en')
$textos = [
    'es' => [
        'bienvenida' => 'Bienvenido/a',
        'catalogo' => 'Catálogo',
        'carrito' => 'Carrito',
        'admin' => 'Panel Admin',
        'salir' => 'Cerrar sesión',
        'visitas' => 'Visitas a la tienda'
    ],
    'en' => [
        'bienvenida' => 'Welcome',
        'catalogo' => 'Catalog',
        'carrito' => 'Cart',
        'admin' => 'Admin Panel',
        'salir' => 'Logout',
        'visitas' => 'Store visits'
    ]
];