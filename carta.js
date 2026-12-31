/* =====================================================================
   CARTA DE CAFÉ CREAM — archivo de datos
   ---------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar para cambiar la carta.
   No hace falta saber programar:

   · Precios: cambia solo los números entre comillas, con coma: "6,40".
     Si un plato no tiene media ración, borra  media: "...",
   · Textos: cambia lo que va entre comillas. Respeta las comillas y la
     coma del final de cada línea. Lo que va entre **dos asteriscos**
     sale en negrita.
   · Estrella de favorito: fav: true      · Guindilla de picante: picante: true
   · Para quitar un plato, borra su bloque entero, desde { hasta },
   · Guarda el archivo y sube la página: el diseño no se toca.

   ALÉRGENOS (14 del Reglamento UE 1169/2011). Se calculan solos a partir
   de los ingredientes: cada ingrediente está UNA vez en el bloque
   «ingredientes», al final de este archivo, con lo que lleva (al) y lo que
   puede contener (trazas). Escríbelos así: Gluten, Crustáceos, Huevos,
   Pescado, Cacahuetes, Soja, Leche, Frutos de cáscara, Apio, Mostaza,
   Sésamo, Sulfitos, Altramuces, Moluscos.
   En cada plato:
   · lleva: [...]    ingredientes que no se pueden quitar
   · quitar: [...]   ingredientes que el cliente puede pedir que quitemos
                     (salsas, queso, toppings). La web dice sola cómo pedir
                     el plato sin cada alérgeno.
   · pan: "..."      pan del bocadillo, que se cambia por pan sin gluten
   · eligeSalsa: true  el cliente elige salsa: se suman sus alérgenos
   Si cambia un producto (otra marca, otro proveedor), cambia solo su línea
   en «ingredientes» y todos los platos que lo usan se actualizan.

   Fuentes: carta impresa «NUEVA CARTA AF_DipticoCream_272x320mm-3.pdf»
   (precios y textos, comprobados línea a línea el 30/12/2026; coinciden
   con Ágora). Ingredientes: escandallos de Haddock y recetario dictado.
   Alérgenos (31/12/2026): hoja antigua del bar y, donde no hay etiqueta,
   lo habitual en ese tipo de producto, con el criterio «mejor de más que
   de menos». Detalle y fuente de cada ingrediente:
   CC_DATOS_Alergenos_2026.xlsx.
   ===================================================================== */

window.CARTA = {

  actualizada: "31/12/2026",

  // Lo que más vendemos: recuadro al principio de la carta, solo con el título.
  // Se le pueden añadir líneas debajo con formatos: [...] y nota: "..." (sin precios: no salen en la carta impresa).
  cerveza: {
    titulo: "La cerveza, siempre helada"
  },

  raciones: {
    titulo: "Raciones",
    icono: "bravas-base",
    columnas: ["Media", "Entera"],
    platos: [
      { nombre: "Patatas Bravas", fav: true, media: "4,40", entera: "6,40",
        desc: "Nuestras famosas bravas con alioli y salsa brava",
        lleva: ["patata-bravas", "alioli"], quitar: ["sriracha", "barra"] },
      { nombre: "Patatas Rancheras", entera: "6,80",
        desc: "Patatas con salsa ranchera, queso y bacon",
        lleva: ["patata", "ranchera"], quitar: ["salsa-cheddar", "bacon"] },
      { nombre: "Tiras de Pollo", entera: "10,90",
        desc: "Con salsa a elegir entre miel y mostaza o kimchi y alioli",
        lleva: ["tiras", "freidora"], quitar: [], eligeSalsa: true },
      { nombre: "Nachos Supreme", fav: true, entera: "10,90",
        desc: "Guacamole, chilli con carne, crema agria, queso cheddar y nuestro pico de gallo casero",
        lleva: ["nachos", "salsa-cheddar"], quitar: ["chili", "crema-agria", "guacamole", "pico-gallo"] },
      { nombre: "Ensalada Cream", entera: "6,90",
        desc: "Lechuga, tomate, cebolla crujiente, pollo y salsa césar",
        lleva: ["mezclum", "tomate", "tiras", "freidora"], quitar: ["cesar", "vinagreta", "cebolla-frita"] },
      { nombre: "Alitas de Pollo", entera: "9,90",
        desc: "Con salsa barbacoa",
        lleva: ["alitas", "freidora"], quitar: ["bbq"] },
      { nombre: "Salchipapa", entera: "7,90",
        desc: "Con patatas, salchichas, bacon, salsa de queso, kimchi y cebolla crujiente",
        lleva: ["patata", "salchicha"], quitar: ["salsa-cheddar", "kimchi", "cebolla-frita", "bacon"] },
      { nombre: "Patatas Trufadas", fav: true, entera: "8,90",
        desc: "Patatas con yema de huevo, trufa y queso forcello rallado por encima",
        lleva: ["patata", "yema", "salsa-trufa"], quitar: ["forcello"] }
    ]
  },

  perritos: {
    titulo: "Perritos",
    icono: "perrito",
    menu: true,                       // muestra «¡Hazlo menú!»
    platos: [
      { nombre: "Perrito Simple", precio: "3,70",
        desc: "Perrito con queso y cebolla crujiente (ponle las salsas que quieras)",
        lleva: ["pan-brioche", "salchicha"], quitar: ["salsa-cheddar", "cebolla-frita"], eligeSalsa: true },
      { nombre: "Perrito Completo", precio: "4,40",
        desc: "Perrito con bacon, queso y cebolla crujiente (ponle las salsas que quieras)",
        lleva: ["pan-brioche", "salchicha"], quitar: ["salsa-cheddar", "cebolla-frita", "bacon"], eligeSalsa: true },
      { nombre: "Perrito Cream", fav: true, precio: "4,90",
        desc: "Perrito con guacamole, bacon y nuestro pico de gallo casero (ponle las salsas que quieras)",
        lleva: ["pan-brioche", "salchicha"], quitar: ["guacamole", "bacon", "pico-gallo"], eligeSalsa: true },
      { nombre: "Perrito Calamares", precio: "5,90",
        desc: "Perrito de calamares con nuestro alioli casero",
        lleva: ["pan-brioche", "calamares", "freidora"], quitar: ["alioli"] }
    ]
  },

  salsas: [
    { nombre: "Barbacoa", ing: "bbq" },
    { nombre: "Alioli", ing: "alioli" },
    { nombre: "Kimchi", ing: "kimchi" },
    { nombre: "Ketchup", ing: "ketchup" },
    { nombre: "Mayonesa", ing: "mayonesa" },
    { nombre: "Mostaza", ing: "mostaza" },
    { nombre: "Jalapeño", ing: "salsa-jalapeno" },
    { nombre: "Sriracha", ing: "sriracha" }
  ],

  // Salsas que no salen en la carta de los perritos pero sí en los alérgenos
  salsasOtras: [
    { nombre: "Miel y mostaza (tiras de pollo)", ing: "miel-mostaza" }
  ],

  menu: {
    titulo: "Convierte tu bocadillo, o perrito en menú",
    lineas: [
      "Añade **patatas** y **bebida** grande por **+3,40€**",
      "Tunea tus **patatas** y hazlas **rancheras** por **+0,90€**"
    ],
    nuevo: true,
    sinGluten: "*Posibilidad de pedir tu bocadillo sin gluten"
  },

  bocadillos: {
    titulo: "Bocadillos",
    icono: "bocadillo",
    grupos: [
      { titulo: "Especiales", icono: "roseta", menu: true, platos: [
        { num: 1, nombre: "Pollo Trufado", fav: true, precio: "10,90",
          desc: "Pollo frito, salsa de boletus, mayo trufada y cebolla caramelizada",
          pan: "pan-media", lleva: ["pollo-asado"], quitar: ["hongo", "mayo-trufa", "cebolla-caram"] },
        { num: 2, nombre: "Carrilleras", fav: true, precio: "13,90",
          desc: "Carrilleras, patata paja, queso forcello y... ¡Dipea!",
          pan: "pan-media", lleva: ["carrilleras"], quitar: ["patata-paja", "forcello"] },
        { num: 3, nombre: "Vegetalísimo", precio: "7,80",
          desc: "Lechuga, queso de cabra, cebolla caramelizada, salsa tártara y pesto",
          pan: "pan-media", lleva: ["mezclum"], quitar: ["cebolla-caram", "queso", "pesto", "tartara"] },
        { num: 4, nombre: "Mortadela Italiana", fav: true, precio: "11,90",
          desc: "Mortadela italiana, burrata, pesto y tomate seco",
          pan: "pan-media", lleva: ["mortadela"], quitar: ["burrata", "pesto", "tomate-seco"] },
        { num: 5, nombre: "Pulled Pork", picante: true, precio: "8,40",
          desc: "Pulled pork, cebolla morada encurtida, salsa de pimienta y jalapeños",
          pan: "pan-media", lleva: ["pulled-pork"], quitar: ["cebolla-encurt", "jalapenos", "pimienta"] }
      ]},
      { titulo: "Clásicos", menu: true, platos: [
        { num: 6, nombre: "Pollo", precio: "7,90",
          desc: "Pollo con cebolla caramelizada, pimientos del piquillo y queso de cabra o cheddar",
          pan: "pan-media", lleva: ["pollo-asado"], quitar: ["cebolla-caram", "piquillo", "queso"] },
        { num: 7, nombre: "Calamares", fav: true, precio: "7,90",
          desc: "Calamares y nuestro alioli casero",
          pan: "pan-media", lleva: ["calamares", "freidora"], quitar: ["alioli"] },
        { num: 8, nombre: "Bacon", precio: "7,40",
          desc: "Bacon con pimientos del piquillo y queso de cabra o cheddar",
          pan: "pan-media", lleva: ["bacon"], quitar: ["piquillo", "queso"] },
        { num: 9, nombre: "Vegetal de Pollo", precio: "6,80",
          desc: "Lechuga, mayonesa, pollo, cebolla caramelizada, tomate y vinagre de módena",
          pan: "pan-media", lleva: ["pollo-asado", "mezclum", "tomate"], quitar: ["mayonesa", "cebolla-caram", "balsamico"] },
        { num: 10, nombre: "Cream Extreme", precio: "9,90",
          desc: "Pollo con tumaca, jamón pasado y queso de cabra",
          pan: "pan-media", lleva: ["pollo-asado", "jamon"], quitar: ["tumaca", "queso"] }
      ]}
    ]
  },

  postres: {
    titulo: "Postres",
    icono: "helado",
    platos: [
      { nombre: "Coulant de Chocolate", precio: "5,90",
        desc: "Con helado de vainilla y sirope de chocolate",
        lleva: ["coulant"], quitar: ["helado", "sirope"] }
    ]
  },

  // ===== INGREDIENTES: alérgenos de cada uno (al = lleva · trazas = puede contener) =====
  // nombre = cómo sale en «pídelo sin …». El producto concreto y la fuente de cada dato
  // están en CC_DATOS_Alergenos_2026.xlsx (hoja Ingredientes).
  ingredientes: {
    "pan-media": { nombre: "pan", al: ["Gluten", "Sésamo"], trazas: ["Huevos", "Soja", "Leche"] },
    "barra": { nombre: "pan", al: ["Gluten", "Sésamo"], trazas: ["Huevos", "Soja", "Leche"] },
    "pan-brioche": { nombre: "pan", al: ["Gluten", "Huevos", "Soja", "Leche", "Sésamo"], trazas: [] },
    "pan-sin-gluten": { nombre: "pan sin gluten", al: [], trazas: ["Gluten", "Huevos", "Soja", "Leche"] },
    "patata": { nombre: "patatas", al: [], trazas: [] },
    "patata-bravas": { nombre: "patatas", al: [], trazas: ["Gluten"] },
    "patata-paja": { nombre: "patata paja", al: [], trazas: [] },
    "pollo-asado": { nombre: "pollo", al: [], trazas: ["Gluten", "Soja", "Leche"] },
    "tiras": { nombre: "tiras de pollo", al: ["Gluten"], trazas: ["Huevos", "Soja", "Leche", "Apio", "Mostaza", "Sésamo"] },
    "alitas": { nombre: "alitas", al: [], trazas: ["Gluten", "Soja", "Leche", "Apio", "Mostaza"] },
    "calamares": { nombre: "calamares", al: ["Gluten", "Moluscos"], trazas: ["Crustáceos", "Huevos", "Pescado", "Soja", "Leche"] },
    "salchicha": { nombre: "salchicha", al: [], trazas: ["Gluten", "Soja", "Leche", "Apio", "Mostaza"] },
    "bacon": { nombre: "bacon", al: ["Soja"], trazas: ["Leche"] },
    "carrilleras": { nombre: "carrilleras", al: ["Sulfitos"], trazas: ["Gluten", "Soja", "Leche", "Apio", "Mostaza"] },
    "pulled-pork": { nombre: "pulled pork", al: ["Mostaza"], trazas: ["Gluten", "Soja", "Apio", "Sulfitos"] },
    "mortadela": { nombre: "mortadela", al: [], trazas: ["Leche", "Frutos de cáscara"] },
    "jamon": { nombre: "jamón", al: [], trazas: [] },
    "chili": { nombre: "chili", al: ["Gluten"], trazas: ["Soja", "Apio"] },
    "queso": { nombre: "queso", al: ["Leche"], trazas: [] },
    "forcello": { nombre: "queso Forcello", al: ["Leche"], trazas: ["Huevos"] },
    "burrata": { nombre: "burrata", al: ["Leche"], trazas: [] },
    "salsa-cheddar": { nombre: "salsa de queso", al: ["Leche"], trazas: ["Gluten", "Soja"] },
    "crema-agria": { nombre: "crema agria", al: ["Leche"], trazas: [] },
    "yema": { nombre: "yema", al: ["Huevos"], trazas: [] },
    "nachos": { nombre: "nachos", al: ["Leche"], trazas: ["Gluten", "Soja"] },
    "alioli": { nombre: "alioli", al: ["Huevos"], trazas: [] },
    "mayonesa": { nombre: "mayonesa", al: ["Huevos"], trazas: ["Mostaza"] },
    "mayo-trufa": { nombre: "mayonesa trufada", al: ["Huevos"], trazas: ["Leche", "Mostaza"] },
    "salsa-trufa": { nombre: "salsa de trufa", al: ["Huevos"], trazas: ["Leche", "Mostaza"] },
    "ranchera": { nombre: "salsa ranchera", al: ["Huevos"], trazas: ["Gluten", "Leche", "Mostaza"] },
    "cesar": { nombre: "salsa césar", al: ["Huevos", "Pescado", "Leche", "Mostaza"], trazas: ["Gluten", "Sulfitos"] },
    "miel-mostaza": { nombre: "salsa miel y mostaza", al: ["Huevos", "Mostaza"], trazas: ["Gluten", "Sulfitos"] },
    "bbq": { nombre: "salsa barbacoa", al: ["Mostaza"], trazas: ["Gluten", "Soja", "Apio", "Sulfitos"] },
    "kimchi": { nombre: "kimchi", al: ["Gluten", "Crustáceos", "Pescado", "Soja"], trazas: ["Sésamo", "Moluscos"] },
    "sriracha": { nombre: "sriracha", al: ["Moluscos"], trazas: [] },
    "ketchup": { nombre: "ketchup", al: [], trazas: ["Apio", "Mostaza"] },
    "mostaza": { nombre: "mostaza", al: ["Mostaza"], trazas: ["Sulfitos"] },
    "salsa-jalapeno": { nombre: "salsa de jalapeño", al: [], trazas: ["Huevos", "Leche", "Mostaza", "Sulfitos"] },
    "pesto": { nombre: "pesto", al: ["Leche", "Frutos de cáscara"], trazas: ["Huevos", "Cacahuetes"] },
    "tartara": { nombre: "salsa tártara", al: ["Huevos", "Mostaza"], trazas: ["Pescado", "Sulfitos"] },
    "pimienta": { nombre: "salsa de pimienta", al: [], trazas: ["Gluten", "Huevos", "Soja", "Leche", "Apio", "Mostaza", "Sulfitos"] },
    "hongo": { nombre: "salsa de boletus", al: [], trazas: [] },
    "guacamole": { nombre: "guacamole", al: [], trazas: ["Leche"] },
    "pico-gallo": { nombre: "pico de gallo", al: [], trazas: [] },
    "tumaca": { nombre: "tumaca", al: [], trazas: [] },
    "vinagreta": { nombre: "vinagreta", al: [], trazas: ["Sulfitos"] },
    "balsamico": { nombre: "vinagre de Módena", al: ["Sulfitos"], trazas: [] },
    "cebolla-caram": { nombre: "cebolla caramelizada", al: [], trazas: ["Sulfitos"] },
    "cebolla-frita": { nombre: "cebolla crujiente", al: ["Gluten"], trazas: ["Soja", "Leche"] },
    "cebolla-encurt": { nombre: "cebolla encurtida", al: [], trazas: ["Sulfitos"] },
    "tomate-seco": { nombre: "tomate seco", al: ["Sulfitos"], trazas: [] },
    "jalapenos": { nombre: "jalapeños", al: [], trazas: [] },
    "piquillo": { nombre: "piquillos", al: [], trazas: [] },
    "mezclum": { nombre: "lechuga", al: [], trazas: [] },
    "tomate": { nombre: "tomate", al: [], trazas: [] },
    "coulant": { nombre: "coulant", al: ["Gluten", "Huevos", "Soja", "Leche"], trazas: ["Cacahuetes", "Frutos de cáscara"] },
    "helado": { nombre: "helado", al: ["Huevos", "Leche"], trazas: ["Gluten", "Cacahuetes", "Soja", "Frutos de cáscara"] },
    "sirope": { nombre: "sirope", al: [], trazas: ["Soja", "Leche", "Frutos de cáscara"] },
    "freidora": { nombre: "freidora", al: [], trazas: ["Gluten", "Moluscos"] }
  }
};
