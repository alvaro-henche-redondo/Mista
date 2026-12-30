# Mista
Trabajo Fundamentos 26/27

- **Web:** https://alvaro-henche-redondo.github.io/Mista/
- **Repositorio:** https://github.com/alvaro-henche-redondo/Mista

## La startup

Mista ofrece a las empresas contenido de marketing hecho con IA generativa (imágenes, vídeos y textos) y analiza las estadísticas de sus redes. Lo que la distingue es que nada se publica sin que lo apruebe una persona.

La idea viene de la Práctica 1, donde vimos que la IA ahorra tiempo pero también se inventa precios y ofertas.

- **Misión:** que una empresa pequeña pueda publicar contenido propio con frecuencia sin contratar una agencia y sabiendo siempre qué sale en su nombre.
- **Visión:** que usar IA en marketing sea algo normal, con una persona que responda del resultado.
- **Objetivos del primer año:** llegar a los 112 clientes del punto de equilibrio, empezar por las pymes y no publicar ninguna pieza sin aprobar.

## Mapa de navegación

![Mapa de navegación de Mista](images/sitemap.svg)

- **Tres niveles:** inicio, secciones y páginas de cada sección.
- **Menú principal:** siete secciones, iguales en todas las páginas.
- **Pie de página:** precios, información legal y mapa del sitio. Son páginas que se buscan en momentos concretos y alargarían demasiado el menú.
- **Versión web:** `public/mapa.html` tiene el mismo mapa con enlaces.


## Diseño del producto

### Qué es Mista
Mista ofrece dos servicios a empresas: analiza sus redes sociales con IA y crea contenido de marketing (imágenes, vídeos y textos) a partir de ese análisis. Nada se publica hasta que una persona lo aprueba.

### Por qué hemos elegido este producto
En la Práctica 1 trabajamos la IA generativa en el marketing. Una de las conclusiones fue que la IA ahorra tiempo, pero necesita supervisión humana. Con Mista hemos llevado esa idea a un servicio que podría contratar una empresa.

### Problema que resuelve
Muchas empresas pequeñas no tienen a una persona dedicada solo a las redes. Publican poco y no aprovechan sus estadísticas. Si usan una IA sin revisar el resultado, pueden acabar publicando precios u ofertas falsas.

### Usuarios
- **Restaurantes:** necesitan publicar menús y ofertas cada semana.
- **Tiendas online:** necesitan saber qué anuncio les funciona mejor.
- **Gimnasios:** necesitan mensajes distintos para socios nuevos y para los que han dejado de ir.

### Propuesta de valor
El contenido sale de los datos de cada empresa y siempre lo aprueba una persona de esa empresa.

### Páginas de producto y preguntas frecuentes
`producto.html` y `faq.html` usan la hoja común `styles.css` y una propia, `producto.css`, con los estilos que solo necesitan estas dos páginas. Las columnas están hechas con CSS Grid y pasan a una sola en pantallas de menos de 900px. En las preguntas hemos usado `details` y `summary` porque se abren y se cierran sin JavaScript.


## Modelo de negocio

Mista cobra una suscripción según el número de marcas y de piezas de contenido al mes. Un texto o una imagen cuenta como 1 pieza y un vídeo corto, como 5.

| Plan | Mensual | Anual | Marcas | Piezas al mes | Precio por pieza |
|---|---|---|---|---|---|
| Básico | 29 € | 290 € | 1 | 30 | 0,97 € |
| Profesional | 79 € | 790 € | 3 | 120 | 0,66 € |
| Agencia | 199 € | 1990 € | 10 | 400 | 0,50 € |

- **Límite de piezas:** cada generación tiene un coste, así que un uso ilimitado podría hacer que un cliente costara más de lo que paga.
- **Pago anual:** se pagan 10 meses de 12. Mista cobra por adelantado a cambio del descuento.
- **Sin plan gratuito:** generar vídeo e imagen gratis sería caro. En su lugar se ofrece una demo.

### Punto de equilibrio (ejemplo con cifras supuestas)

Suponemos que todos los clientes tienen el plan Profesional, con un coste variable de 25 € al mes por cliente y unos costes fijos de 6000 € al mes.

- Margen por cliente: 79 − 25 = 54 € al mes.
- Clientes necesarios: 6000 / 54 = 111,1, es decir, **112 clientes**.

## Selección de socios

Se han elegido empresas reales que cubren las partes que Mista necesitaría para funcionar. No existe ningún acuerdo con ellas.

| Empresa | Qué cubre | Motivo |
|---|---|---|
| Metricool | Análisis de redes | Referencia en medición de redes sociales. También ofrece funciones de IA, así que es a la vez una posible competidora. |
| Adobe | Imagen y vídeo | Presenta su IA, Firefly, como apta para uso comercial. |
| OpenAI | Texto e imagen | Ofrece sus modelos por API, lo que evita entrenar uno propio. |
| Canva | Diseño | Permite retocar las propuestas sin saber diseño gráfico. |
| Meta | Publicación | Sus redes son un canal donde publicar y una fuente de estadísticas. |

## Criterios de asignación de roles

### Dani Ochoa: CEO y COO (director ejecutivo y de operaciones)

- **Responsabilidades:** definir la misión, la visión y los objetivos, contar la historia del proyecto, hacer el organigrama y documentar el reparto del trabajo.
- **Habilidades:** organización y liderazgo. También conoce bien la empresa en conjunto, no solo su parte.
- **Interés:** es ambicioso y le gusta llevar la iniciativa y tomar decisiones, que es lo que piden estos dos puestos.
- **Por qué los dos roles juntos:** hay siete puestos y somos seis. CEO y COO son los que mejor se combinan, porque los objetivos que marca uno son los que el otro tiene que repartir en tareas.

### Álvaro Henche: CTO (director de tecnología)

- **Responsabilidades:** crear el repositorio, publicar la web con GitHub Pages, hacer la portada, el menú y los estilos comunes, y revisar el conjunto antes de la entrega.
- **Habilidades:** organización y revisión del trabajo. Ya había usado Git, GitHub, HTML y CSS, y viene de una FP de desarrollo de aplicaciones.
- **Interés:** le gusta organizar y cuadrar las cosas, y comprobar que todo está completo.
- **Por qué este rol:** las páginas de los demás se apoyan en una base común, así que hace falta alguien que la prepare y compruebe que todas las partes encajan.

### Diego Valverde: CPO (director de producto)

- **Responsabilidades:** definir qué ofrece Mista, a quién va dirigido y qué problema resuelve, y preparar las preguntas frecuentes.
- **Habilidades:** creatividad y facilidad para aportar ideas. Dar clases particulares también ayuda a explicar las cosas de forma sencilla.
- **Interés:** le gustaría montar su propia empresa, y este puesto obliga a pensar qué necesita un cliente.
- **Por qué este rol:** propuso los dos servicios de Mista, el contenido con IA y el análisis de redes.

### Juan Moya: CMO (director de marketing)

- **Responsabilidades:** escribir los artículos del blog, explicar cómo se usa la IA en marketing y qué límites tiene, y preparar el formulario de contacto para pedir una demo.
- **Habilidades:** creatividad y comunicación, útiles para elegir los temas del blog y explicarlos de forma sencilla. El inglés ayuda a consultar fuentes originales, como la sentencia sobre el chatbot de Air Canada que cita el blog.
- **Interés:** el marketing digital, las redes sociales y cómo consigue clientes un negocio por internet.
- **Por qué este rol:** el blog atrae al visitante y el formulario lo convierte en un posible cliente. Tiene sentido que las dos partes las lleve la misma persona.

### Marcos de la Mota: CFO (director financiero)

- **Responsabilidades:** definir los planes y precios, explicar el modelo de negocio, calcular el punto de equilibrio, seleccionar las empresas de la sección de socios y redactar los textos legales.
- **Habilidades que aplica:** el cálculo y el razonamiento lógico que se trabajan en Ingeniería Informática, útiles para comparar planes, costes y márgenes. El inglés ayuda a consultar la documentación de las empresas del sector.
- **Interés:** entender cómo se sostiene económicamente un producto de IA, en el que cada contenido generado tiene un coste.
- **Por qué este rol:** une la parte técnica con la económica. Para fijar los precios hay que entender cómo funciona el producto y qué lo encarece, por ejemplo, que un vídeo consuma más que un texto.

### Adrián López: UX/UI Lead (responsable de experiencia de usuario e interfaz)

- **Responsabilidades:** hacer el mapa de navegación, revisar que las páginas sean coherentes y fáciles de usar y documentar las decisiones de diseño.
- **Habilidades:** atención al detalle y orden, útiles para revisar muchas páginas y ver qué no encaja entre ellas. También explicar las cosas de forma sencilla.
- **Interés:** fijarse en cómo usa la gente una web, si encuentra lo que busca y si funciona igual en el móvil.
- **Por qué este rol:** cada uno hace sus propias páginas, así que hace falta alguien que mire la web entera como la vería un visitante.

## Tecnologías utilizadas

| Tecnología | Para qué la hemos usado |
|---|---|
| HTML | Contenido y estructura de cada página, con etiquetas como `header`, `nav`, `main` y `footer`. |
| CSS | Colores, tipografía y distribución. Las columnas están hechas con Grid y Flexbox, y con `@media` se adaptan al móvil. |
| JavaScript | Menú del móvil, cambio entre precio mensual y anual, y validación del formulario. Todo se ejecuta en el navegador. |
| Git y GitHub | Guardar el historial y juntar el trabajo de los seis en un mismo repositorio. |
| GitHub Pages | Publicar la web directamente desde la rama `main`. |
| Claude (IA) | Apoyo para preparar la base de la web, revisar el proyecto y redactar parte de la documentación. |

### Decisiones técnicas

- **Sin frameworks:** la web es pequeña y estática, así que basta con HTML, CSS y JavaScript.
- **Rutas relativas:** GitHub Pages sirve la web dentro de `/Mista/`. Con rutas como `../css/styles.css` funciona igual en local y publicada.
- **Hoja de estilos común:** los colores son variables de `styles.css`, así que un cambio se aplica a todas las páginas.
- **Menú sin JavaScript:** si el script no carga, en el móvil el menú se ve siempre abierto y se puede seguir navegando.
- **Formulario sin servidor:** comprueba los campos y muestra un mensaje, pero no envía ni guarda datos.

### Qué hemos aprendido

- A repartir una web en archivos para que varias personas trabajen a la vez.
- A validar un formulario y a mostrar errores claros con JavaScript.
- A usar Git en equipo: bajar los cambios de los demás antes de subir los propios.

## Descripción del trabajo realizado

### Reparto de tareas

Cada uno se encarga de las páginas relacionadas con su puesto, además de su página personal. Así casi nunca tocamos dos personas el mismo archivo.

| Integrante | Rol | Parte de la web |
|---|---|---|
| Álvaro Henche | CTO | Repositorio, GitHub Pages, `index.html`, menú, estilos comunes y primera versión del logo |
| Dani Ochoa | CEO y COO | `startup.html` y organigrama de `equipo.html` |
| Diego Valverde | CPO | Producto y preguntas frecuentes |
| Juan Moya | CMO | Blog y contacto |
| Marcos de la Mota | CFO | Precios, socios y textos legales |
| Adrián López | UX/UI Lead | Sitemap y diseño de la interfaz |

### Proceso

Primero se subió la portada con el menú, el pie y los estilos comunes. Sobre esa base, cada uno añadió sus páginas con sus propios commits. Nos coordinamos por un grupo de WhatsApp.

### Estructura del repositorio

- `index.html`: portada, en la raíz para que GitHub Pages la encuentre.
- `public/`: el resto de las páginas.
- `css/`: `styles.css` es común a todas. Los demás archivos solo se cargan donde hacen falta.
- `js/`: `main.js` abre el menú en el móvil. Precios y contacto tienen su propio script.
- `images/`: logo, fotos e ilustraciones.

### Decisiones de la página de la startup y el organigrama

- **Organigrama con listas:** es una lista `<ul>` dentro de otra, igual que la jerarquía que representa. Las líneas son bordes de CSS, así que no hace falta ninguna imagen y los nombres se pueden pulsar.
- **Versión móvil:** cinco columnas no caben en un teléfono. Por debajo de 900px el organigrama se convierte en una lista vertical.
- **Tabla para las áreas:** cada fila relaciona un área, un responsable y una tarea, que es justo para lo que sirve `<table>`.
- **CSS aparte:** estos estilos están en `startup.css` y usan los colores definidos en `styles.css`.

### Decisiones de diseño de la interfaz

- **Colores:** salen del logo. El coral y el azul representan la IA y las personas, y el azul oscuro, la zona donde se mezclan. Están definidos como variables en `styles.css`, así que se cambian en un solo sitio.
- **Contraste:** el texto azul oscuro sobre blanco tiene un contraste de 16,7:1 y los enlaces azules, de 6,5:1. El mínimo de las pautas WCAG (nivel AA) para texto normal es 4,5:1.
- **Coral solo como adorno:** sobre blanco se queda en 2,6:1, por eso no se usa para texto.
- **Foco del teclado:** el borde que indica qué enlace o botón está seleccionado era coral y se veía poco. Ahora es azul, que supera el mínimo de 3:1 para elementos de la interfaz.
- **Tipografía:** se usa la del sistema, que no hay que descargar.
- **Móvil:** por debajo de 900px las columnas se reducen y el menú se abre con un botón.
- **Precios en el pie:** no están en el menú y solo se llegaba a ellos desde algunas páginas. Ahora se puede entrar desde cualquiera.

## Problemas encontrados durante el desarrollo

| Problema | Solución |
|---|---|
| Costó desarrollar algunas funciones, integrarlas en la web y asegurarnos de que todo tomaba forma correctamente. | Separar cada función en su propio archivo (`main.js`, `precios.js` y `contacto.js`) y hacer una revisión final del conjunto. |
| El menú enlazaba a páginas que todavía no existían, porque la portada se subió antes que el resto. | Acordar los nombres de los archivos y comprobar todos los enlaces al final. |
| A la página de precios solo se llegaba desde algunas páginas. | Añadirla al pie, que es común a toda la web. |
| El borde que marca el foco del teclado se veía poco. | Cambiarlo de coral a azul, que tiene más contraste. |
| Un commit de Álvaro no quedó enlazado a su cuenta de GitHub porque el correo de Git tenía dos cifras cambiadas. | Corregirlo con `git config user.email`. |
| La dirección de la web daba error 404 porque GitHub Pages no estaba activado. | Activarlo en los ajustes del repositorio, con la rama `main` y la carpeta raíz. |

## Conclusiones

- **Producto:** Mista lleva a un servicio concreto lo que vimos en la Práctica 1: la IA ahorra tiempo, pero una persona tiene que revisar lo que se publica. Si fuera una empresa real, lo siguiente sería comprobar con clientes si los precios y los costes supuestos se sostienen.
- **Trabajo en equipo:** repartir las páginas por roles permitió avanzar en paralelo. A cambio, hizo falta una revisión final para ver la web como un conjunto.
- **Decisiones técnicas:** una base común de estilos y menú ayudó a que las páginas de seis personas parecieran de la misma empresa. Como el menú está copiado en cada página, cambiarlo obliga a editar todos los archivos. Es lo primero que mejoraríamos.
- **Conocimientos:** hemos practicado HTML, CSS y JavaScript, el uso de Git en grupo y la publicación de una web con GitHub Pages.
