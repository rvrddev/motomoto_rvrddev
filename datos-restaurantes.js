/* =====================================================================
   MOTOMOTO · DATOS DE RESTAURANTES
   ---------------------------------------------------------------------
   Las imágenes ahora usan URLs reales (Unsplash).
   Si quieres usar tus propias imágenes locales, reemplaza la URL por:
     "img/restaurantes/<id>/productos/<id>.png"
   ===================================================================== */

/* =====================================================================
   OPCIONES DE PRODUCTO (sabores, gaseosa, extras con recargo)
   ---------------------------------------------------------------------
   A cualquier producto le puedes agregar  opciones:[ ...grupos... ]
   Cada GRUPO es una pregunta que el cliente responde antes de agregar:

     { id:"sabores",              // identificador corto (sin espacios)
       nombre:"Sabores",          // etiqueta que sale en la boleta y WhatsApp
       titulo:"Elige 2 sabores",  // título que ve el cliente en el selector
       ayuda:"texto opcional",    // (opcional) línea pequeña bajo el título
       min:2, max:2,              // cuántas debe elegir. min:0 = opcional
       opciones:[
         {nombre:"Pepperoni"},                       // sin recargo
         {nombre:"Hawaiana", extra:1},               // +S/ 1.00
         {nombre:"Cuatro Quesos", extra:2, nota:"con gorgonzola"},
         {nombre:"Criolla", agotado:true}            // se muestra tachada
       ] }

   · min/max por defecto: min 1 y max 1 (elegir una, obligatorio).
   · max 1  → se elige con círculos (radio).  max > 1 → casillas con límite.
   · "extra" es lo que se suma al precio del producto por cada opción elegida.
   · Un grupo opcional (min:0) sirve para "agrega otra gaseosa", "extra queso", etc.
   · Cada combinación distinta es una línea distinta en el pedido.
   ===================================================================== */

const RESTAURANTES = [
  {
    id: "pizzeria-don-luigi",
    categoria: "Pizza",
    nombre: "Pizzería Don Luigi",
    etiqueta: "#1 Más pedido",
    calificacion: 4.8,
    tiempo: "25 min",
    telefono: "+51 961 000 101",
    ubicacion: {
      direccion: "Por completar (calle y número)",
      zona: "Centro", ciudad: "Pucallpa", referencia: "",
      lat: -8.37800, lng: -74.55520
    },
    horario: {
      lunes:{abre:"11:00",cierra:"23:00"}, martes:{abre:"11:00",cierra:"23:00"},
      miercoles:{abre:"11:00",cierra:"23:00"}, jueves:{abre:"11:00",cierra:"23:00"},
      viernes:{abre:"11:00",cierra:"00:00"}, sabado:{abre:"11:00",cierra:"00:00"},
      domingo:{abre:"11:00",cierra:"23:00"}
    },
    logo:  "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"pizzas", nombre:"Pizzas", emoji:"🍕"},
      {id:"pastas-horno", nombre:"Pastas y horno", emoji:"🍝"},
      {id:"ensaladas", nombre:"Ensaladas", emoji:"🥗"},
      {id:"postres", nombre:"Postres", emoji:"🍰"}
    ],
    productos: [
      {id:"pizza-margarita", subcategoria:"pizzas", nombre:"Pizza Margarita", emoji:"🍕", precio:28, tiempo:"20 min",
       descripcion:"Salsa de tomate casera, mozzarella fundida y albahaca fresca.",
       imagen:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=400&fit=crop"},
      {id:"pepperoni", subcategoria:"pizzas", nombre:"Pepperoni", emoji:"🍕", precio:34, tiempo:"25 min",
       descripcion:"Doble porción de pepperoni crocante con mozzarella.",
       imagen:"https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=400&fit=crop"},
      {id:"lasana", subcategoria:"pastas-horno", nombre:"Lasaña", emoji:"🍝", precio:26, tiempo:"25 min",
       descripcion:"Capas de pasta, carne al ragú y bechamel gratinada.",
       imagen:"https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=400&fit=crop"},
      {id:"cuatro-quesos", subcategoria:"pizzas", nombre:"Cuatro Quesos", emoji:"🍕", precio:36, tiempo:"25 min",
       descripcion:"Mozzarella, parmesano, gorgonzola y provolone.",
       imagen:"https://images.unsplash.com/photo-1548369937-47519962c11a?w=400&h=400&fit=crop"},
      {id:"calzone", subcategoria:"pastas-horno", nombre:"Calzone", emoji:"🥟", precio:24, tiempo:"25 min",
       descripcion:"Masa rellena de jamón y queso, dorada al horno.",
       imagen:"https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=400&h=400&fit=crop"},
      {id:"ensalada-caprese", subcategoria:"ensaladas", nombre:"Ensalada Caprese", emoji:"🥗", precio:18, tiempo:"10 min",
       descripcion:"Tomate, mozzarella y albahaca fresca.",
       imagen:"https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&h=400&fit=crop"},
      {id:"tiramisu", subcategoria:"postres", nombre:"Tiramisú", emoji:"🍰", precio:15, tiempo:"5 min",
       descripcion:"Postre italiano de café y mascarpone.",
       imagen:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=400&fit=crop"},
      /* EJEMPLO: de 4 sabores se eligen exactamente 2 (mitad y mitad), sin recargo */
      {id:"pizza-mitad-y-mitad", subcategoria:"pizzas", nombre:"Pizza Mitad y Mitad", emoji:"🍕", precio:38, tiempo:"30 min",
       descripcion:"Pizza grande con dos sabores a tu gusto, mitad y mitad.",
       imagen:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=400&fit=crop",
       opciones:[
         {id:"sabores", nombre:"Sabores", titulo:"Elige 2 sabores", ayuda:"Una mitad de cada sabor", min:2, max:2,
          opciones:["Margarita","Pepperoni","Cuatro Quesos","Hawaiana"]}
       ]}
    ]
  },

  {
    id: "la-pizzeria-del-puerto",
    categoria: "Pizza",
    nombre: "La Pizzería del Puerto",
    etiqueta: "Horno de leña",
    calificacion: 4.6, tiempo: "30 min",
    telefono: "+51 961 000 102",
    ubicacion: {direccion:"Por completar",zona:"Yarinacocha",ciudad:"Pucallpa",referencia:"",lat:-8.33800,lng:-74.57770},
    horario: {
      lunes:{abre:"11:00",cierra:"23:00"}, martes:{abre:"11:00",cierra:"23:00"},
      miercoles:{abre:"11:00",cierra:"23:00"}, jueves:{abre:"11:00",cierra:"23:00"},
      viernes:{abre:"11:00",cierra:"00:00"}, sabado:{abre:"11:00",cierra:"00:00"},
      domingo:{abre:"11:00",cierra:"23:00"}
    },
    logo:  "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"pizzas", nombre:"Pizzas", emoji:"🍕"},
      {id:"pastas", nombre:"Pastas", emoji:"🍝"},
      {id:"acompanar", nombre:"Para acompañar", emoji:"🥖"},
      {id:"bebidas", nombre:"Bebidas", emoji:"🥤"}
    ],
    productos: [
      {id:"pizza-amazonica", subcategoria:"pizzas", nombre:"Pizza Amazónica", emoji:"🍕", precio:36, tiempo:"30 min",
       descripcion:"Cecina, plátano maduro y queso derretido.",
       imagen:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop"},
      {id:"hawaiana", subcategoria:"pizzas", nombre:"Hawaiana", emoji:"🍕", precio:30, tiempo:"25 min",
       descripcion:"Jamón, piña dulce y mucho queso.",
       imagen:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=400&fit=crop"},
      {id:"fettuccine-alfredo", subcategoria:"pastas", nombre:"Fettuccine Alfredo", emoji:"🍝", precio:27, tiempo:"25 min",
       descripcion:"Pasta al dente en salsa cremosa de parmesano.",
       imagen:"https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop"},
      {id:"pizza-criolla", subcategoria:"pizzas", nombre:"Pizza Criolla", emoji:"🍕", precio:33, tiempo:"30 min",
       descripcion:"Chorizo, cebolla morada y ají amarillo.",
       imagen:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=400&fit=crop"},
      {id:"pan-al-ajo", subcategoria:"acompanar", nombre:"Pan al ajo", emoji:"🥖", precio:10, tiempo:"10 min",
       descripcion:"Pan crujiente con mantequilla de ajo y queso.",
       imagen:"https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400&h=400&fit=crop"},
      {id:"ravioles", subcategoria:"pastas", nombre:"Ravioles", emoji:"🍝", precio:28, tiempo:"25 min",
       descripcion:"Rellenos de ricota en salsa de tomate.",
       imagen:"https://images.unsplash.com/photo-1587740908075-9e245070dfaa?w=400&h=400&fit=crop"},
      {id:"gaseosa-1l", subcategoria:"bebidas", nombre:"Gaseosa 1L", emoji:"🥤", precio:8, tiempo:"5 min",
       descripcion:"Bien fría.",
       imagen:"https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400&h=400&fit=crop"},
      /* EJEMPLO: de 3 sabores elige 2; uno no cuesta nada, otro +S/ 1 y otro +S/ 2 */
      {id:"pizza-mixta", subcategoria:"pizzas", nombre:"Pizza Mixta", emoji:"🍕", precio:32, tiempo:"30 min",
       descripcion:"Pizza mediana con dos sabores. Algunos sabores llevan recargo.",
       imagen:"https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=400&fit=crop",
       opciones:[
         {id:"sabores", nombre:"Sabores", titulo:"Elige 2 sabores", min:2, max:2, opciones:[
           {nombre:"Hawaiana"},
           {nombre:"Criolla", extra:1},
           {nombre:"Amazónica", extra:2, nota:"con cecina"}
         ]}
       ]}
    ]
  },

  {
    id: "burger-house",
    categoria: "Burger",
    nombre: "Burger House",
    etiqueta: "#2 Más pedido",
    calificacion: 4.7, tiempo: "20 min",
    telefono: "+51 961 000 103",
    ubicacion: {direccion:"Por completar",zona:"Yarinacocha",ciudad:"Pucallpa",referencia:"",lat:-8.33690,lng:-74.57900},
    horario: {
      lunes:{abre:"11:00",cierra:"23:00"}, martes:{abre:"11:00",cierra:"23:00"},
      miercoles:{abre:"11:00",cierra:"23:00"}, jueves:{abre:"11:00",cierra:"23:00"},
      viernes:{abre:"11:00",cierra:"00:00"}, sabado:{abre:"11:00",cierra:"00:00"},
      domingo:{abre:"11:00",cierra:"23:00"}
    },
    logo:  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"hamburguesas", nombre:"Hamburguesas", emoji:"🍔"},
      {id:"hot-dogs", nombre:"Hot dogs", emoji:"🌭"},
      {id:"snacks", nombre:"Snacks", emoji:"🍟"},
      {id:"bebidas", nombre:"Bebidas", emoji:"🥤"}
    ],
    productos: [
      {id:"doble-cheese", subcategoria:"hamburguesas", nombre:"Doble Cheese", emoji:"🍔", precio:22, tiempo:"20 min",
       descripcion:"Doble carne jugosa, cheddar fundido y salsa de la casa.",
       imagen:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=400&fit=crop"},
      {id:"hot-dog-especial", subcategoria:"hot-dogs", nombre:"Hot Dog Especial", emoji:"🌭", precio:14, tiempo:"15 min",
       descripcion:"Salchicha premium, papas al hilo, queso y salsas.",
       imagen:"https://images.unsplash.com/photo-1612392061787-2d078b3e573c?w=400&h=400&fit=crop"},
      {id:"papas-loaded", subcategoria:"snacks", nombre:"Papas Loaded", emoji:"🍟", precio:16, tiempo:"15 min",
       descripcion:"Papas crocantes con cheddar, tocino y cebollita.",
       imagen:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=400&fit=crop"},
      /* EJEMPLO: el combo incluye una gaseosa a elegir; otros sabores cuestan más; y puede sumar otra (opcional) */
      {id:"combo-doble", subcategoria:"hamburguesas", nombre:"Combo Doble Cheese", emoji:"🍔", precio:29, tiempo:"20 min",
       descripcion:"Doble Cheese + papas + gaseosa personal a elegir.",
       imagen:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=400&fit=crop",
       opciones:[
         {id:"gaseosa", nombre:"Gaseosa", titulo:"Tu gaseosa (incluida)", min:1, max:1, opciones:[
           {nombre:"Inca Kola"},{nombre:"Coca-Cola"},
           {nombre:"Sprite", extra:1},{nombre:"Fanta", extra:1},{nombre:"Inca Kola Zero", extra:1.5}
         ]},
         {id:"gaseosa2", nombre:"Otra gaseosa", titulo:"¿Otra gaseosa? (opcional)", min:0, max:1, opciones:[
           {nombre:"Inca Kola", extra:4},{nombre:"Coca-Cola", extra:4},{nombre:"Sprite", extra:4}
         ]}
       ]},
      {id:"burger-clasica", subcategoria:"hamburguesas", nombre:"Burger Clásica", emoji:"🍔", precio:18, tiempo:"15 min",
       descripcion:"Carne, lechuga, tomate y mayonesa.",
       imagen:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop"},
      {id:"nuggets", subcategoria:"snacks", nombre:"Nuggets", emoji:"🍗", precio:15, tiempo:"15 min",
       descripcion:"Ocho piezas crocantes con dip a elección.",
       imagen:"https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=400&fit=crop"},
      {id:"aros-de-cebolla", subcategoria:"snacks", nombre:"Aros de cebolla", emoji:"🧅", precio:12, tiempo:"15 min",
       descripcion:"Empanizados y dorados, con salsa rosada.",
       imagen:"https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=400&fit=crop"},
      {id:"malteada", subcategoria:"bebidas", nombre:"Malteada", emoji:"🥤", precio:12, tiempo:"10 min",
       descripcion:"Vainilla, chocolate o fresa.",
       imagen:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop"}
    ]
  },

  {
    id: "grill-ucayali",
    categoria: "Burger",
    nombre: "Grill Ucayali",
    etiqueta: "Parrilla",
    calificacion: 4.5, tiempo: "25 min",
    telefono: "+51 961 000 104",
    ubicacion: {direccion:"Por completar",zona:"Centro",ciudad:"Pucallpa",referencia:"",lat:-8.37470,lng:-74.55390},
    horario: {
      lunes:{abre:"11:00",cierra:"23:00"}, martes:{abre:"11:00",cierra:"23:00"},
      miercoles:{abre:"11:00",cierra:"23:00"}, jueves:{abre:"11:00",cierra:"23:00"},
      viernes:{abre:"11:00",cierra:"00:00"}, sabado:{abre:"11:00",cierra:"00:00"},
      domingo:{abre:"11:00",cierra:"23:00"}
    },
    logo:  "https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"hamburguesas", nombre:"Hamburguesas", emoji:"🍔"},
      {id:"parrilla", nombre:"Parrilla", emoji:"🍖"},
      {id:"ensaladas", nombre:"Ensaladas", emoji:"🥗"},
      {id:"bebidas", nombre:"Bebidas", emoji:"🍋"}
    ],
    productos: [
      {id:"burger-amazonica", subcategoria:"hamburguesas", nombre:"Burger Amazónica", emoji:"🍔", precio:24, tiempo:"25 min",
       descripcion:"Carne a la parrilla, queso, plátano frito y ají charapita.",
       imagen:"https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=400&fit=crop"},
      {id:"bbq-bacon", subcategoria:"hamburguesas", nombre:"BBQ Bacon", emoji:"🍔", precio:26, tiempo:"25 min",
       descripcion:"Tocino crocante, cebolla caramelizada y salsa BBQ.",
       imagen:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=400&fit=crop"},
      {id:"alitas-bbq", subcategoria:"parrilla", nombre:"Alitas BBQ", emoji:"🍗", precio:20, tiempo:"20 min",
       descripcion:"Alitas bañadas en la salsa que elijas, con papas.",
       imagen:"https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400&h=400&fit=crop",
       /* EJEMPLO: sabor de las alitas (uno obligatorio) + aderezos opcionales con límite */
       opciones:[
         {id:"salsa", nombre:"Sabor", titulo:"Elige el sabor de tus alitas", min:1, max:1, opciones:[
           {nombre:"BBQ"},{nombre:"Acevichada"},{nombre:"Picante"},{nombre:"Maracuyá", extra:1}
         ]},
         {id:"dips", nombre:"Dips", titulo:"Agrega dips (opcional)", ayuda:"Hasta 2, S/ 1.50 cada uno", min:0, max:2, opciones:[
           {nombre:"Mayonesa de ajo", extra:1.5},{nombre:"Ají amarillo", extra:1.5},{nombre:"Queso cheddar", extra:1.5}
         ]}
       ]},
      {id:"costillas-bbq", subcategoria:"parrilla", nombre:"Costillas BBQ", emoji:"🍖", precio:38, tiempo:"30 min",
       descripcion:"Costillar al horno en salsa BBQ con papas.",
       imagen:"https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop"},
      {id:"choripan", subcategoria:"parrilla", nombre:"Choripán", emoji:"🌭", precio:13, tiempo:"15 min",
       descripcion:"Chorizo a la parrilla con chimichurri.",
       imagen:"https://images.unsplash.com/photo-1599889959407-8e15b1d5b1c9?w=400&h=400&fit=crop"},
      {id:"ensalada-grill", subcategoria:"ensaladas", nombre:"Ensalada Grill", emoji:"🥗", precio:16, tiempo:"10 min",
       descripcion:"Verduras frescas y pollo a la parrilla.",
       imagen:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop"},
      {id:"limonada", subcategoria:"bebidas", nombre:"Limonada", emoji:"🍋", precio:7, tiempo:"5 min",
       descripcion:"Natural, frozen o con hierbabuena.",
       imagen:"https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=400&fit=crop"}
    ]
  },

  {
    id: "sushi-bar",
    categoria: "Sushi",
    nombre: "Sushi Bar",
    etiqueta: "Recomendado",
    calificacion: 4.9, tiempo: "35 min",
    telefono: "+51 961 000 105",
    ubicacion: {direccion:"Por completar",zona:"Centro",ciudad:"Pucallpa",referencia:"",lat:-8.37910,lng:-74.55520},
    horario: {
      lunes:{abre:"12:00",cierra:"22:30"}, martes:{abre:"12:00",cierra:"22:30"},
      miercoles:{abre:"12:00",cierra:"22:30"}, jueves:{abre:"12:00",cierra:"22:30"},
      viernes:{abre:"12:00",cierra:"00:00"}, sabado:{abre:"12:00",cierra:"00:00"},
      domingo:{abre:"12:00",cierra:"22:30"}
    },
    logo:  "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"rolls", nombre:"Rolls", emoji:"🍣"},
      {id:"nigiri", nombre:"Nigiri", emoji:"🍙"},
      {id:"ramen", nombre:"Ramen", emoji:"🍜"},
      {id:"entradas", nombre:"Entradas", emoji:"🫛"},
      {id:"bebidas", nombre:"Bebidas", emoji:"🍵"}
    ],
    productos: [
      {id:"acevichado-roll", subcategoria:"rolls", nombre:"Acevichado Roll", emoji:"🍣", precio:32, tiempo:"35 min",
       descripcion:"Langostino tempura, palta y salsa acevichada.",
       imagen:"https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=400&fit=crop"},
      {id:"maki-fresh", subcategoria:"rolls", nombre:"Maki Fresh", emoji:"🍱", precio:28, tiempo:"30 min",
       descripcion:"Roll fresco de salmón y pepino.",
       imagen:"https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&h=400&fit=crop"},
      {id:"tempura-roll", subcategoria:"rolls", nombre:"Tempura Roll", emoji:"🍤", precio:30, tiempo:"35 min",
       descripcion:"Roll crocante relleno de langostino y queso crema.",
       imagen:"https://images.unsplash.com/photo-1607301405390-d831c242f59b?w=400&h=400&fit=crop"},
      {id:"salmon-nigiri", subcategoria:"nigiri", nombre:"Salmón Nigiri", emoji:"🍣", precio:26, tiempo:"25 min",
       descripcion:"Seis piezas de salmón fresco sobre arroz.",
       imagen:"https://images.unsplash.com/photo-1615361200141-f45040f367be?w=400&h=400&fit=crop"},
      {id:"ramen", subcategoria:"ramen", nombre:"Ramen", emoji:"🍜", precio:30, tiempo:"30 min",
       descripcion:"Caldo intenso con cerdo, huevo y fideos.",
       imagen:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=400&fit=crop"},
      {id:"edamame", subcategoria:"entradas", nombre:"Edamame", emoji:"🫛", precio:12, tiempo:"10 min",
       descripcion:"Vainas al vapor con sal marina.",
       imagen:"https://images.unsplash.com/photo-1615485291234-9d694218aeb3?w=400&h=400&fit=crop"},
      {id:"te-verde", subcategoria:"bebidas", nombre:"Té Verde", emoji:"🍵", precio:6, tiempo:"5 min",
       descripcion:"Caliente o frío.",
       imagen:"https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400&h=400&fit=crop"}
    ]
  },

  {
    id: "sakura-roll",
    categoria: "Sushi",
    nombre: "Sakura Roll",
    etiqueta: "Para compartir",
    calificacion: 4.6, tiempo: "40 min",
    telefono: "+51 961 000 106",
    ubicacion: {direccion:"Por completar",zona:"Manantay",ciudad:"Pucallpa",referencia:"",lat:-8.40010,lng:-74.54730},
    horario: {
      lunes:{abre:"12:00",cierra:"22:30"}, martes:{abre:"12:00",cierra:"22:30"},
      miercoles:{abre:"12:00",cierra:"22:30"}, jueves:{abre:"12:00",cierra:"22:30"},
      viernes:{abre:"12:00",cierra:"00:00"}, sabado:{abre:"12:00",cierra:"00:00"},
      domingo:{abre:"12:00",cierra:"22:30"}
    },
    logo:  "https://images.unsplash.com/photo-1553621042-f6e147245754?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"rolls", nombre:"Rolls", emoji:"🍣"},
      {id:"combos", nombre:"Combos", emoji:"🍱"},
      {id:"entradas", nombre:"Entradas", emoji:"🥟"},
      {id:"sopas-fideos", nombre:"Sopas y fideos", emoji:"🍜"},
      {id:"postres", nombre:"Postres", emoji:"🍡"}
    ],
    productos: [
      {id:"california-roll", subcategoria:"rolls", nombre:"California Roll", emoji:"🍣", precio:29, tiempo:"35 min",
       descripcion:"Kanikama, palta y pepino, cubierto de ajonjolí.",
       imagen:"https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=400&fit=crop"},
      {id:"combo-sakura", subcategoria:"combos", nombre:"Combo Sakura", emoji:"🍱", precio:54, tiempo:"40 min",
       descripcion:"24 piezas surtidas para compartir.",
       imagen:"https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=400&h=400&fit=crop"},
      {id:"gyozas", subcategoria:"entradas", nombre:"Gyozas", emoji:"🥟", precio:18, tiempo:"25 min",
       descripcion:"Empanaditas japonesas de cerdo.",
       imagen:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=400&fit=crop"},
      {id:"ebi-furai-roll", subcategoria:"rolls", nombre:"Ebi Furai Roll", emoji:"🍤", precio:31, tiempo:"35 min",
       descripcion:"Langostino empanizado con salsa teriyaki.",
       imagen:"https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&h=400&fit=crop"},
      {id:"sopa-miso", subcategoria:"sopas-fideos", nombre:"Sopa Miso", emoji:"🍲", precio:12, tiempo:"15 min",
       descripcion:"Caldo de miso con tofu y alga.",
       imagen:"https://images.unsplash.com/photo-1607301405390-d831c242f59b?w=400&h=400&fit=crop"},
      {id:"yakisoba", subcategoria:"sopas-fideos", nombre:"Yakisoba", emoji:"🍜", precio:24, tiempo:"25 min",
       descripcion:"Fideos salteados con verduras y pollo.",
       imagen:"https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=400&fit=crop"},
      {id:"mochi", subcategoria:"postres", nombre:"Mochi", emoji:"🍡", precio:10, tiempo:"5 min",
       descripcion:"Bolitas de arroz rellenas de helado.",
       imagen:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop"}
    ]
  },

  {
    id: "polleria-el-rey",
    categoria: "Pollo",
    nombre: "Pollería El Rey",
    etiqueta: "Clásico",
    calificacion: 4.6, tiempo: "30 min",
    telefono: "+51 961 000 107",
    ubicacion: {direccion:"Por completar",zona:"Manantay",ciudad:"Pucallpa",referencia:"",lat:-8.39900,lng:-74.54860},
    horario: {
      lunes:{abre:"12:00",cierra:"23:30"}, martes:{abre:"12:00",cierra:"23:30"},
      miercoles:{abre:"12:00",cierra:"23:30"}, jueves:{abre:"12:00",cierra:"23:30"},
      viernes:{abre:"12:00",cierra:"00:00"}, sabado:{abre:"12:00",cierra:"00:00"},
      domingo:{abre:"12:00",cierra:"23:30"}
    },
    logo:  "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"brasa", nombre:"Pollo a la brasa", emoji:"🍗"},
      {id:"parrillas", nombre:"Parrillas", emoji:"🍢"},
      {id:"extras", nombre:"Extras", emoji:"🍟"},
      {id:"postres", nombre:"Postres", emoji:"🍮"},
      {id:"bebidas", nombre:"Bebidas", emoji:"🥤"}
    ],
    productos: [
      {id:"1-4-de-pollo", subcategoria:"brasa", nombre:"1/4 de pollo", emoji:"🍗", precio:18, tiempo:"25 min",
       descripcion:"Pollo a la brasa dorado con papas fritas y ensalada.",
       imagen:"https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=400&fit=crop"},
      {id:"pollo-entero", subcategoria:"brasa", nombre:"Pollo entero", emoji:"🍗", precio:62, tiempo:"35 min",
       descripcion:"Pollo entero a la brasa con papas y ensalada.",
       imagen:"https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=400&h=400&fit=crop"},
      {id:"anticuchos", subcategoria:"parrillas", nombre:"Anticuchos", emoji:"🍢", precio:16, tiempo:"20 min",
       descripcion:"Brochetas de corazón con papa y choclo.",
       imagen:"https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&h=400&fit=crop"},
      {id:"1-8-de-pollo", subcategoria:"brasa", nombre:"1/8 de pollo", emoji:"🍗", precio:12, tiempo:"20 min",
       descripcion:"Porción personal con papas y ensalada.",
       imagen:"https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=400&fit=crop"},
      {id:"salchipapa", subcategoria:"extras", nombre:"Salchipapa", emoji:"🍟", precio:14, tiempo:"15 min",
       descripcion:"Papas fritas con salchicha y cremas.",
       imagen:"https://images.unsplash.com/photo-1630431341973-02e1b662ec35?w=400&h=400&fit=crop"},
      {id:"mazamorra", subcategoria:"postres", nombre:"Mazamorra", emoji:"🍮", precio:7, tiempo:"5 min",
       descripcion:"Postre criollo de maíz morado.",
       imagen:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop"},
      {id:"chicha-morada", subcategoria:"bebidas", nombre:"Chicha morada", emoji:"🥤", precio:8, tiempo:"5 min",
       descripcion:"Jarra bien helada.",
       imagen:"https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&h=400&fit=crop"}
    ]
  },

  {
    id: "brasas-del-ucayali",
    categoria: "Pollo",
    nombre: "Brasas del Ucayali",
    etiqueta: "Sabor amazónico",
    calificacion: 4.5, tiempo: "30 min",
    telefono: "+51 961 000 108",
    ubicacion: {direccion:"Por completar",zona:"Centro",ciudad:"Pucallpa",referencia:"",lat:-8.37580,lng:-74.55390},
    horario: {
      lunes:{abre:"12:00",cierra:"23:30"}, martes:{abre:"12:00",cierra:"23:30"},
      miercoles:{abre:"12:00",cierra:"23:30"}, jueves:{abre:"12:00",cierra:"23:30"},
      viernes:{abre:"12:00",cierra:"00:00"}, sabado:{abre:"12:00",cierra:"00:00"},
      domingo:{abre:"12:00",cierra:"23:30"}
    },
    logo:  "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"amazonicos", nombre:"Platos amazónicos", emoji:"🥘"},
      {id:"brasa", nombre:"Pollo a la brasa", emoji:"🍗"},
      {id:"acompanamientos", nombre:"Acompañamientos", emoji:"🍟"},
      {id:"bebidas", nombre:"Bebidas", emoji:"🥤"}
    ],
    productos: [
      {id:"juane-de-gallina", subcategoria:"amazonicos", nombre:"Juane de gallina", emoji:"🥘", precio:18, tiempo:"25 min",
       descripcion:"Arroz sazonado con gallina envuelto en hoja de bijao.",
       imagen:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=400&fit=crop"},
      {id:"tacacho-con-cecina", subcategoria:"amazonicos", nombre:"Tacacho con cecina", emoji:"🥓", precio:22, tiempo:"25 min",
       descripcion:"Plátano verde machacado con cecina dorada.",
       imagen:"https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop"},
      {id:"1-2-pollo", subcategoria:"brasa", nombre:"1/2 pollo", emoji:"🍗", precio:34, tiempo:"30 min",
       descripcion:"Medio pollo a la brasa con papas fritas.",
       imagen:"https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&h=400&fit=crop"},
      {id:"inchicapi", subcategoria:"amazonicos", nombre:"Inchicapi", emoji:"🥣", precio:20, tiempo:"25 min",
       descripcion:"Sopa de maní con gallina y yuca.",
       imagen:"https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=400&fit=crop"},
      {id:"patarashca", subcategoria:"amazonicos", nombre:"Patarashca", emoji:"🐟", precio:26, tiempo:"30 min",
       descripcion:"Pescado envuelto en bijao y asado.",
       imagen:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=400&fit=crop"},
      {id:"yuca-frita", subcategoria:"acompanamientos", nombre:"Yuca frita", emoji:"🍟", precio:10, tiempo:"15 min",
       descripcion:"Dorada y crocante con ají de la casa.",
       imagen:"https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=400&fit=crop"},
      {id:"refresco-de-cocona", subcategoria:"bebidas", nombre:"Refresco de cocona", emoji:"🥤", precio:7, tiempo:"5 min",
       descripcion:"Fruta amazónica bien fría.",
       imagen:"https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=400&fit=crop"}
    ]
  },

  {
    id: "chifa-oriental",
    categoria: "Chifa",
    nombre: "Chifa Oriental",
    etiqueta: "Sabor de la casa",
    calificacion: 4.5, tiempo: "30 min",
    telefono: "+51 961 000 109",
    ubicacion: {direccion:"Por completar",zona:"Centro",ciudad:"Pucallpa",referencia:"",lat:-8.37470,lng:-74.55520},
    horario: {
      lunes:{abre:"11:00",cierra:"23:00"}, martes:{abre:"11:00",cierra:"23:00"},
      miercoles:{abre:"11:00",cierra:"23:00"}, jueves:{abre:"11:00",cierra:"23:00"},
      viernes:{abre:"11:00",cierra:"00:00"}, sabado:{abre:"11:00",cierra:"00:00"},
      domingo:{abre:"11:00",cierra:"23:00"}
    },
    logo:  "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"arroces", nombre:"Arroces", emoji:"🍚"},
      {id:"tallarines", nombre:"Tallarines", emoji:"🍜"},
      {id:"casa", nombre:"Platos de la casa", emoji:"🍗"},
      {id:"entradas", nombre:"Entradas", emoji:"🥟"},
      {id:"bebidas", nombre:"Bebidas", emoji:"🍵"}
    ],
    productos: [
      {id:"tallarin-saltado", subcategoria:"tallarines", nombre:"Tallarín Saltado", emoji:"🍜", precio:22, tiempo:"25 min",
       descripcion:"Tallarines salteados al wok con pollo y verduras.",
       imagen:"https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=400&fit=crop"},
      {id:"arroz-chaufa", subcategoria:"arroces", nombre:"Arroz Chaufa", emoji:"🍚", precio:20, tiempo:"20 min",
       descripcion:"Arroz frito al wok con huevo y pollo.",
       imagen:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=400&fit=crop"},
      {id:"wantan-frito", subcategoria:"entradas", nombre:"Wantán Frito", emoji:"🥟", precio:14, tiempo:"15 min",
       descripcion:"Ocho wantanes crocantes con salsa agridulce.",
       imagen:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=400&fit=crop"},
      {id:"chaufa-de-mariscos", subcategoria:"arroces", nombre:"Chaufa de Mariscos", emoji:"🦐", precio:28, tiempo:"25 min",
       descripcion:"Arroz al wok con mariscos y cebollita china.",
       imagen:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=400&fit=crop"},
      {id:"chi-jau-kay", subcategoria:"casa", nombre:"Chi Jau Kay", emoji:"🍗", precio:24, tiempo:"25 min",
       descripcion:"Pollo troceado en salsa de ostión.",
       imagen:"https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=400&fit=crop"},
      {id:"kam-lu-wantan", subcategoria:"casa", nombre:"Kam Lu Wantán", emoji:"🥟", precio:26, tiempo:"25 min",
       descripcion:"Wantán frito con verduras en salsa agridulce.",
       imagen:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=400&fit=crop"},
      {id:"te-chifa", subcategoria:"bebidas", nombre:"Té Chifa", emoji:"🍵", precio:4, tiempo:"5 min",
       descripcion:"Té caliente de cortesía.",
       imagen:"https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400&h=400&fit=crop"}
    ]
  },

  {
    id: "chifa-dragon-dorado",
    categoria: "Chifa",
    nombre: "Chifa Dragón Dorado",
    etiqueta: "Wok a la leña",
    calificacion: 4.4, tiempo: "35 min",
    telefono: "+51 961 000 110",
    ubicacion: {direccion:"Por completar",zona:"Manantay",ciudad:"Pucallpa",referencia:"",lat:-8.40120,lng:-74.54730},
    horario: {
      lunes:{abre:"11:00",cierra:"23:00"}, martes:{abre:"11:00",cierra:"23:00"},
      miercoles:{abre:"11:00",cierra:"23:00"}, jueves:{abre:"11:00",cierra:"23:00"},
      viernes:{abre:"11:00",cierra:"00:00"}, sabado:{abre:"11:00",cierra:"00:00"},
      domingo:{abre:"11:00",cierra:"23:00"}
    },
    logo:  "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"especiales", nombre:"Especiales", emoji:"🍜"},
      {id:"salteados", nombre:"Salteados", emoji:"🥩"},
      {id:"arroces", nombre:"Arroces", emoji:"🍚"},
      {id:"sopas-entradas", nombre:"Sopas y entradas", emoji:"🍲"},
      {id:"bebidas", nombre:"Bebidas", emoji:"🥤"}
    ],
    productos: [
      {id:"aeropuerto", subcategoria:"especiales", nombre:"Aeropuerto", emoji:"🍜", precio:26, tiempo:"30 min",
       descripcion:"Arroz chaufa y tallarín saltado en un solo plato.",
       imagen:"https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&h=400&fit=crop"},
      {id:"pollo-tipakay", subcategoria:"especiales", nombre:"Pollo Tipakay", emoji:"🍗", precio:24, tiempo:"30 min",
       descripcion:"Pollo crocante en salsa agridulce.",
       imagen:"https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=400&fit=crop"},
      {id:"sopa-wantan", subcategoria:"sopas-entradas", nombre:"Sopa Wantán", emoji:"🍲", precio:18, tiempo:"25 min",
       descripcion:"Caldo aromático con wantanes rellenos.",
       imagen:"https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=400&fit=crop"},
      {id:"lomo-saltado", subcategoria:"salteados", nombre:"Lomo Saltado", emoji:"🥩", precio:26, tiempo:"25 min",
       descripcion:"Lomo al wok con cebolla, tomate y papas.",
       imagen:"https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop"},
      {id:"chaufa-especial", subcategoria:"arroces", nombre:"Chaufa Especial", emoji:"🍚", precio:24, tiempo:"25 min",
       descripcion:"Con pollo, cerdo y tortilla de huevo.",
       imagen:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=400&fit=crop"},
      {id:"rollitos-primavera", subcategoria:"sopas-entradas", nombre:"Rollitos Primavera", emoji:"🥟", precio:12, tiempo:"15 min",
       descripcion:"Cuatro rollitos crocantes con salsa.",
       imagen:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=400&fit=crop"},
      {id:"gaseosa-500ml", subcategoria:"bebidas", nombre:"Gaseosa 500ml", emoji:"🥤", precio:5, tiempo:"5 min",
       descripcion:"Bien fría.",
       imagen:"https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400&h=400&fit=crop"}
    ]
  },

  {
    id: "heladeria-polar",
    categoria: "Helados",
    nombre: "Heladería Polar",
    etiqueta: "Para el calor",
    calificacion: 4.8, tiempo: "15 min",
    telefono: "+51 961 000 111",
    ubicacion: {direccion:"Por completar",zona:"Centro",ciudad:"Pucallpa",referencia:"",lat:-8.37800,lng:-74.55780},
    horario: {
      lunes:{abre:"10:00",cierra:"22:00"}, martes:{abre:"10:00",cierra:"22:00"},
      miercoles:{abre:"10:00",cierra:"22:00"}, jueves:{abre:"10:00",cierra:"22:00"},
      viernes:{abre:"10:00",cierra:"00:00"}, sabado:{abre:"10:00",cierra:"00:00"},
      domingo:{abre:"10:00",cierra:"22:00"}
    },
    logo:  "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"sabores", nombre:"Sabores", emoji:"🍨"},
      {id:"copas", nombre:"Copas", emoji:"🍧"},
      {id:"bebidas", nombre:"Bebidas", emoji:"🥤"}
    ],
    productos: [
      {id:"aguaje", subcategoria:"sabores", nombre:"Aguaje", emoji:"🍨", precio:8, tiempo:"10 min",
       descripcion:"Helado cremoso del fruto amazónico.",
       imagen:"https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400&h=400&fit=crop"},
      {id:"camu-camu", subcategoria:"sabores", nombre:"Camu Camu", emoji:"🍧", precio:7, tiempo:"10 min",
       descripcion:"Refrescante y cítrico, cargado de vitamina C.",
       imagen:"https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop"},
      {id:"coco", subcategoria:"sabores", nombre:"Coco", emoji:"🍦", precio:7, tiempo:"10 min",
       descripcion:"Cremoso helado de coco natural.",
       imagen:"https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=400&fit=crop"},
      {id:"chocolate", subcategoria:"sabores", nombre:"Chocolate", emoji:"🍫", precio:7, tiempo:"10 min",
       descripcion:"Cremoso, con cacao amazónico.",
       imagen:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop"},
      {id:"fresa", subcategoria:"sabores", nombre:"Fresa", emoji:"🍓", precio:7, tiempo:"10 min",
       descripcion:"Fruta natural y mucha cremosidad.",
       imagen:"https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop"},
      {id:"copa-polar", subcategoria:"copas", nombre:"Copa Polar", emoji:"🍨", precio:15, tiempo:"10 min",
       descripcion:"Tres sabores con salsa y barquillo.",
       imagen:"https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400&h=400&fit=crop"},
      {id:"batido-de-aguaje", subcategoria:"bebidas", nombre:"Batido de Aguaje", emoji:"🥤", precio:10, tiempo:"10 min",
       descripcion:"Aguaje cremoso, dulce y espeso.",
       imagen:"https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=400&fit=crop"}
    ]
  },

  {
    id: "frozen-amazonia",
    categoria: "Helados",
    nombre: "Frozen Amazonía",
    etiqueta: "Sabores de la selva",
    calificacion: 4.7, tiempo: "20 min",
    telefono: "+51 961 000 112",
    ubicacion: {direccion:"Por completar",zona:"Yarinacocha",ciudad:"Pucallpa",referencia:"",lat:-8.33800,lng:-74.57510},
    horario: {
      lunes:{abre:"10:00",cierra:"22:00"}, martes:{abre:"10:00",cierra:"22:00"},
      miercoles:{abre:"10:00",cierra:"22:00"}, jueves:{abre:"10:00",cierra:"22:00"},
      viernes:{abre:"10:00",cierra:"00:00"}, sabado:{abre:"10:00",cierra:"00:00"},
      domingo:{abre:"10:00",cierra:"22:00"}
    },
    logo:  "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=200&h=200&fit=crop",
    fondo: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=1200&h=400&fit=crop",
    subcategorias: [
      {id:"copas", nombre:"Copas y sundaes", emoji:"🍨"},
      {id:"conos", nombre:"Conos", emoji:"🍦"},
      {id:"raspadillas", nombre:"Raspadillas y paletas", emoji:"🍧"},
      {id:"postres", nombre:"Postres", emoji:"🧇"},
      {id:"bebidas", nombre:"Bebidas", emoji:"🥤"}
    ],
    productos: [
      {id:"copa-selva", subcategoria:"copas", nombre:"Copa Selva", emoji:"🍨", precio:14, tiempo:"15 min",
       descripcion:"Tres bolas de sabores amazónicos.",
       imagen:"https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400&h=400&fit=crop"},
      {id:"cono-doble", subcategoria:"conos", nombre:"Cono Doble", emoji:"🍦", precio:9, tiempo:"10 min",
       descripcion:"Dos bolas a elección en cono crocante.",
       imagen:"https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop"},
      {id:"raspadilla", subcategoria:"raspadillas", nombre:"Raspadilla", emoji:"🍧", precio:6, tiempo:"10 min",
       descripcion:"Hielo raspado con jarabe y leche condensada.",
       imagen:"https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=400&fit=crop"},
      {id:"sundae-cacao", subcategoria:"copas", nombre:"Sundae Cacao", emoji:"🍦", precio:12, tiempo:"10 min",
       descripcion:"Helado de vainilla con cacao y maní.",
       imagen:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop"},
      {id:"waffle-con-helado", subcategoria:"postres", nombre:"Waffle con helado", emoji:"🧇", precio:16, tiempo:"15 min",
       descripcion:"Waffle caliente con dos bolas y miel.",
       imagen:"https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=400&fit=crop"},
      {id:"paleta-de-camu", subcategoria:"raspadillas", nombre:"Paleta de Camu", emoji:"🍧", precio:5, tiempo:"5 min",
       descripcion:"Paleta cítrica de camu camu.",
       imagen:"https://images.unsplash.com/photo-1488900128323-21503983a07e?w=400&h=400&fit=crop"},
      {id:"milkshake", subcategoria:"bebidas", nombre:"Milkshake", emoji:"🥤", precio:11, tiempo:"10 min",
       descripcion:"Cremoso, con el sabor que elijas.",
       imagen:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=400&fit=crop"}
    ]
  }
];

/* ---------- ayudas (no hace falta tocarlas) ---------- */
const DIAS = ['domingo','lunes','martes','miercoles','jueves','viernes','sabado'];

function estaAbierto(r, fecha = new Date()){
  const min = h => { const [a,b] = h.split(':').map(Number); return a*60+b; };
  const ahora = fecha.getHours()*60 + fecha.getMinutes();
  const hoy  = r.horario[DIAS[fecha.getDay()]];
  const ayer = r.horario[DIAS[(fecha.getDay()+6)%7]];
  if (hoy && !hoy.cerrado){
    const a = min(hoy.abre), c = min(hoy.cierra);
    if (c > a ? (ahora >= a && ahora < c) : ahora >= a) return true;
  }
  if (ayer && !ayer.cerrado){
    const a = min(ayer.abre), c = min(ayer.cierra);
    if (c <= a && ahora < c) return true;
  }
  return false;
}
function horarioHoy(r, fecha = new Date()){
  const h = r.horario[DIAS[fecha.getDay()]];
  return (!h || h.cerrado) ? 'Cerrado hoy' : h.abre + ' – ' + h.cierra;
}