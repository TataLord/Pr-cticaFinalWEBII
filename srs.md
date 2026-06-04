Documento de Especificación de Requerimientos de Software (SRS)

Introducción

1.1 Propósito

Este documento es para el desarrollo de una tienda en línea de autopartes. En el que se describen los requisitos funcionales y no funcionales que permitirá a los usuarios consultar un catálogo digital de refacciones, buscar productos por marca, modelo y año del vehículo, agregarlos a un carrito de compras y realizar pagos en línea de forma segura.

1.2 Alcance
La tienda en línea estará diseñada para operar en dispositivos móviles y computadoras de escritorio mediante un navegador web. El frontend será desarrollado utilizando Angular y TypeScript, el backend con Node.js, y se empleará una base de datos SQL para almacenar información de usuarios, productos e inventario. El sistema se alojará en Google Cloud, utilizando infraestructura básica en la nube con HTTPS habilitado para garantizar conexiones seguras.

1.3 Definiciones, Acronimos y Abreviaturas

UI: User Interface (Interfaz de Usuario)
UX: User Experience (Experiencia de Usuario)
SQL: Structured Query Language
HTTPS: HyperText Transfer Protocol Secure
CRUD: Create, Read, Update, Delete (Crear, Leer, Actualizar, Eliminar)
API: Application Programming Interface (Interfaz de Programación de Aplicaciones).
API REST: Arquitectura de servicios web basada en HTTP para comunicación cliente-servidor.
Node.js: Entorno de ejecución para JavaScript del lado del servidor.
Express.js: Framework para Node.js utilizado para crear APIs y servidores web.
Angular: Framework para desarrollo de aplicaciones web frontend.
TypeScript: Superset de JavaScript con tipado estático.
MySQL: Sistema de gestión de bases de datos relacional.
1.4 Referencias

Guía de estilo de Angular: Angular Style Guide
Documentación oficial de Node.js
Documentación oficial de TypeScript
Estándar SQL: SQL:2016 Standard
Ley Federal de Protección de Datos Personales en Posesión de los Particulares (México)

1.5 Descripción General

El sistema proporcionará una plataforma digital para la venta de autopartes en México. Los usuarios podrán registrarse, iniciar sesión, buscar refacciones específicas y realizar compras en línea mediante una pasarela de pago segura.

Descripción General del Producto

2.1 Perspectiva del Producto

El sistema es una aplicación web de comercio electrónico que funcionará como plataforma digital para la venta de autopartes en México. La aplicación servirá como interfaz entre los clientes y la tienda, permitiendo consultar un catálogo digital de refacciones, buscar piezas por marca, modelo y año del vehículo, agregarlas a un carrito de compra y realizar pagos en línea de manera segura.

2.2 Funciones del Producto
Gestión de Usuarios: Registro de nuevos usuarios, autenticación segura, inicio y cierre de sesión, recuperación de contraseñas y almacenamiento protegido de datos personales.
Exploración del Catálogo: Visualización del catálogo digital de autopartes con descripción técnica, compatibilidad por vehículo, imágenes y precios actualizados.
Búsqueda Avanzada: Sistema de filtrado por marca, modelo, año del vehículo y tipo de pieza para facilitar la identificación correcta de la refacción.
Carrito de Compras: Agregar, eliminar y modificar productos en el carrito, con cálculo automático de subtotal y total.
Procesamiento de Pedidos: Confirmación de pedidos, validación de disponibilidad en inventario y generación de número de orden.
Procesamiento de Pagos: Integración con pasarela de pago externa para realizar transacciones electrónicas seguras.
Gestión de Inventario: Actualización automática del stock al confirmarse una compra y control manual desde el panel administrativo.
Administración: Panel administrativo para gestión de productos (crear, editar, eliminar), consulta de pedidos y supervisión básica del sistema.


2.3 Características del Cliente
Clientes: Usuarios finales que buscan adquirir autopartes en línea. Pueden ser propietarios de vehículos particulares o representantes de talleres mecánicos. Requieren una interfaz clara, sencilla y confiable para identificar correctamente la pieza que necesitan.
Administradores: Personal autorizado encargado de gestionar el catálogo de productos, actualizar inventario y supervisar pedidos. Poseen conocimientos básicos de uso de plataformas digitales.

2.4 Restricciones

La aplicación debe ser compatible con los navegadores más utilizados (Chrome, Firefox, Safari y Edge).

El sistema debe cumplir con la Ley Federal de Protección de Datos Personales en México.

Las transacciones electrónicas deberán realizarse mediante pasarelas de pago que cumplan con estándares de seguridad vigentes.

El sistema dependerá de la disponibilidad del servicio de alojamiento en la nube (Google Cloud Platform).

El presupuesto del proyecto se mantiene dentro del rango estimado en el análisis financiero.



2.5 Suposiciones y Dependencias

Suposiciones:

Los usuarios contarán con acceso a internet para utilizar la plataforma.

Existirá disponibilidad constante de inventario para cumplir con los pedidos.

El servidor en la nube mantendrá disponibilidad adecuada para la operación del sistema.

Dependencias:

La aplicación depende de una pasarela de pago externa para el procesamiento de pagos en línea.

La base de datos MySQL se alojará en un servidor seguro dentro de Google Cloud Platform.

El funcionamiento del sistema depende de la infraestructura tecnológica (electricidad, internet y servicio en la nube).


Módulo Catálogo
3.1.1 Funcionales
RQF1: Lista de productos desde servidor; catálogo de respaldo cuando la consulta principal no devuelve datos útiles (respuesta del backend + modelo productos). Incluye que el servidor sirva catálogo desde BD y, ante fallo de consulta, pueda devolver lista sustituta útil para el cliente.
RQF2: Modelo interno: identificador, nombre, precio, imagen, categoría, descripción y disponibilidad según inventario o respaldo.
RQF3: No permite agregar al carrito ni comprar al instante si el producto está agotado.
RQF4: Búsqueda por coincidencia parcial en nombre, categoría o descripción sobre el catálogo cargado.
RQF5: La búsqueda se puede lanzar desde la barra superior; el recuerdo de búsquedas recientes usa almacenamiento local y alimenta la consulta sobre el catálogo ya cargado.
RQF6: Filtros por marca del producto, marca de automóvil ampliada con modelos, tipo de componente y rango de precio mínimo/máximo.
RQF7: Limpiar filtros y restablecer texto de búsqueda del catálogo.
RQF8: Mensaje claro si falla la carga del catálogo sin impedir el arranque del sitio.
RQF9: Estado vacío cuando filtros y búsqueda no devuelven productos.
RQF37: Cualquier ruta no reconocida redirige al catálogo principal (comportamiento de entrada y navegación hacia el catálogo).
RQF35 (alcance catálogo): El servidor expone la API de productos que consume el catálogo, coherente con el montaje general de la aplicación.
3.1.2 No funcionales
RQNF7: Catálogo usable con mensaje ante fallo del servidor y lista sustituta cuando el servidor la entrega (coordinación frontend–backend productos y comportamiento ante fallo de BD).
RQNF9: Filtrado y navegación del catálogo con sensación de fluidez.
RQNF11: Uso de almacenamiento local estándar para historial de búsquedas ligado a la experiencia de catálogo.
RQNF3 (vista cliente): En desarrollo, orígenes locales explícitos en configuración para consumir la API de productos desde el cliente.
3.1.3 Interfaz
RQI1: Tarjeta con imagen, nombre, sustituto si falla imagen, categoría, descripción, precio en MXN y texto en stock/agotado.
RQI2: Esqueleto y mensaje tipo “cargando productos” durante la carga.
RQI3: Tipografía y espaciado coherentes en cabecera respecto al resto de vistas donde el usuario explora el catálogo.
RQI4: Misma familia visual en cabecera global y vistas de catálogo.
RQI5: Estados de carga, error, lista vacía y éxito en catálogo.
RQI6: Deshabilitar visualmente agregar al carrito y comprar al instante si no hay disponibilidad.
RQI8: Texto alternativo en imágenes de producto y controles usables en catálogo.
Módulo Carrito
3.2.1 Funcionales
RQF17: El carrito es accesible desde la barra de navegación cuando hay sesión (acceso global al módulo carrito).
RQF18: En la barra se muestra el contador de artículos del carrito solo para usuarios autenticados.
RQF19: Quitar ítems y cambiar cantidades con incremento/decremento respetando límites.
RQF20: Vaciar el carrito por completo.
RQF21: Total del carrito en MXN con formato monetario.
RQF22: Tope de unidades totales en carrito y aviso al alcanzarlo.
RQF23: Mensajes breves al agregar o al topar límites (CarritoService).
RQF24: Carrito persistido por usuario en el navegador y recarga correcta al cambiar de cuenta.
RQF38: La cantidad máxima por ítem en el carrito está limitada por el stock disponible del producto en inventario; el botón de incremento se deshabilita visualmente al alcanzar dicho stock y el campo de cantidad no admite valores superiores al stock disponible. Si el usuario intenta superar el límite, el sistema muestra un aviso indicando las unidades disponibles.
3.2.2 No funcionales
RQNF8: Política de datos solo en dispositivo aplicable al carrito por usuario (persistencia local).
RQNF9: Operaciones de carrito fluidas.
3.2.3 Interfaz
RQI5: Mensajes de vacío, confirmación o error en vista carrito.
RQI4: Coherencia visual del carrito con el resto de vistas.
Módulo Sistema de pagos
3.3.1 Funcionales
RQF28: Subtotal sin impuesto, impuesto incluido y total en el flujo de cobro, alineados con precios con impuesto del catálogo.
RQF30: Cobro PayPal vía servidor; en pantalla, espera y fallos del proceso.
RQF35 (alcance pagos): El servidor expone el ciclo de API PayPal: configuración pública al cliente, creación y captura de orden.
3.3.2 No funcionales
RQNF5: Integración de pago tolerante a errores de red y condiciones adversas sin inconsistencia cuando el entorno está documentado (incluye precauciones TLS/dispatcher en desarrollo).
RQNF2 (alcance PayPal): Credenciales PayPal fuera del código fuente, por entorno.
RQNF3 (servidor): Comunicación cifrada en producción; en desarrollo, configuración explícita de orígenes y despliegue acorde al servidor que sirve el pago.
3.3.3 Interfaz
RQI7: SDK/botón PayPal cargado solo donde debe mostrarse.
RQI5: Mensajes de carga, error y éxito propios del cobro con PayPal dentro del flujo de pago.
Módulo Logística / Gestión de pedidos
3.4.1 Funcionales
RQF25: Flujo por pasos: elección de entrega o retiro, datos de domicilio cuando aplica, método de pago con PayPal en la revisión, confirmación con botón integrado (coordinación del pedido y pasos alrededor del cobro; la lógica PayPal como API sigue en sistema de pagos).
RQF26: Elegir dirección guardada, alta nueva, borrar guardadas y opción de guardar la nueva para compras futuras.
RQF27: Omite el paso de dirección cuando el usuario elige retiro en sucursal.
RQF29: Volver al carrito, revisar pasos anteriores desde resúmenes; manejo de carrito vacío y compra confirmada en la misma vista de pago/pedido.
RQF31: Registro del pedido en historial local por usuario con tamaño acotado; vaciar carrito cuando la compra venía del carrito completo; folio y datos de entrega y pago.
RQF32: Descarga de recibo estructurado con folio, fecha, cliente, entrega o modo de retiro, forma de pago, importes e ítems detallados.
RQF33: Tras pago exitoso, solicitar al servidor el envío del recibo por correo sin bloquear la confirmación en pantalla.
RQF34: Lista en “mis compras” del historial guardado en el navegador con fecha, total, ítems, detalle desplegable y descarga del recibo por pedido.
RQF35 (alcance correo): Opción de envío del recibo por correo tras compra mediante endpoint protegido.
3.4.2 No funcionales
RQNF4: Los recibos exportados codifican correctamente caracteres especiales para archivo válido y legible.
RQNF6: Si el envío por correo no puede realizarse, la compra puede completarse igualmente para el usuario (servidor puede omitir envío sin destinatario, etc.).
RQNF8: Direcciones guardadas e historial de compras solo en el dispositivo, sin sincronización entre equipos; tamaño acotado por política en cliente.
RQNF2 (alcance SMTP): Credenciales SMTP y parámetros de correo fuera del código fuente, por entorno.
RQNF9: Pasos de gestión del pedido y checkout con sensación de fluidez.
3.4.3 Interfaz
RQI5: Carga, error, validación de formularios de entrega/dirección y estados en lista de compras y detalle desplegable.
RQI8: Accesibilidad en formularios de pasos del checkout relacionados con logística del pedido.
RQI4: Misma línea visual entre direcciones guardadas, checkout y pedidos.
Módulo Clientes (facturación)
3.5.1 Funcionales
RQF10: Registro, inicio de sesión, verificación de correo con código de un solo uso y solicitud de reenvío.
RQF11: Correo verificado obligatorio para sesión completa; si el login no está permitido, orientación al flujo de verificación.
RQF12: Persistencia de sesión tras login válido y cierre de sesión borrando credenciales y datos locales del usuario.
RQF13: Rutas de carrito, checkout/pago e historial exigen usuario autenticado y redirección a login guardando retorno (authGuard).
RQF14: Si el usuario ya tiene sesión y entra solo a registro, inicio de sesión o verificación de correo, el sistema lo envía al catálogo (guestGuard y comportamiento de rutas de invitado).
RQF15: Solo usuarios con sesión añaden desde catálogo; invitado va a login con retorno al catálogo (componente catálogo + guardias).
RQF16: Compra inmediata con sesión va al pago; sin sesión, login con retorno al flujo de pago.
RQF35 (alcance cuenta): Endpoints de cuenta: registro, login, verificación, reenvío y perfil protegido; forma parte del servidor que habilita la facturación ligada al usuario autenticado.
RQF36: Credencial de sesión completa solo tras verificar correo; eliminación de registros pendientes caducados al repetir registro.
3.5.2 No funcionales
RQNF1: Contraseñas irreversibles (hash); códigos de verificación protegidos para que no circulen innecesariamente en claro en almacenamiento.
RQNF10: Peticiones a operaciones privadas incluyen identificación de sesión acordada con el servidor en la cabecera (AuthInterceptor y token).
RQNF12: La aplicación puede prestarse por SSR; los guards del cliente no comprometen la seguridad al hidratar la página.
RQNF2 (alcance JWT y secretos de auth): Claves y secretos fuera del código fuente público mediante configuración por entorno.
RQNF3 (servidor general): En producción comunicaciones cifradas; en desarrollo orígenes locales explícitos (cors, configuración), como marco del servidor que también sirve auth.
3.5.3 Interfaz
RQI5: Mensajes explícitos de carga, error y validación en registro, login y verificación de correo.
RQI3 / RQI4 (cuenta): Coherencia tipográfica y visual en pantallas de cuenta y sesión respecto al resto de la aplicación.

Módulo Administración
3.6.1 Funcionales
RQF39: Solo los usuarios con rol `admin` pueden acceder al panel de administración de inventario; cualquier usuario con otro rol es redirigido al catálogo al intentar acceder a la ruta del panel (adminGuard).
RQF40: El sistema redirige automáticamente a los usuarios con rol `admin` al panel de inventario cuando acceden a la ruta raíz, en lugar de mostrarles el catálogo de clientes (homeGuard).
RQF41: El administrador puede crear productos especificando nombre (obligatorio), descripción, precio (obligatorio, mayor o igual a cero), marca, modelo, tipo de pieza, stock (mayor o igual a cero) e imagen URL.
RQF42: El administrador puede editar todos los campos de un producto existente y persistir los cambios en la base de datos.
RQF43: El administrador puede eliminar productos del sistema.
RQF44: El panel de administración muestra estadísticas calculadas en tiempo real: total de productos registrados, cantidad de productos con stock mayor a cero y cantidad de productos agotados.
RQF45: Al confirmarse un pago exitoso mediante PayPal, el sistema descuenta automáticamente del inventario en la base de datos las cantidades adquiridas de cada producto comprado; el valor de stock no puede resultar negativo.
3.6.2 No funcionales
RQNF13: Cada endpoint de administración del backend valida de forma independiente el token JWT y el rol `admin` del usuario, sin depender únicamente de las guardas del cliente; un token inválido o un rol distinto a `admin` recibe respuesta 401 o 403 respectivamente.
RQNF14: La operación de reducción de stock utiliza la expresión SQL `GREATEST(0, stock - n)`, garantizando que el valor de inventario nunca quede en negativo ante accesos concurrentes o errores en la cantidad recibida.
3.6.3 Interfaz
RQI9: El panel de administración presenta una tabla con todos los productos del catálogo, incluyendo columnas de stock, precio y controles de edición y eliminación por fila.
RQI10: Los contadores de estadísticas (total de productos, en stock, agotados) se recalculan y muestran en tiempo real tras cada operación de creación, edición o eliminación sobre el inventario.

Módulo Perfil de Usuario
3.7.1 Funcionales
RQF46: El usuario autenticado puede consultar y actualizar sus datos personales: nombre, apellido y teléfono; el correo electrónico es de solo lectura y no se puede modificar desde el perfil.
RQF47: El usuario puede gestionar un catálogo de direcciones de entrega almacenadas en la base de datos, con operaciones de alta, edición, eliminación y marcado de una dirección como principal; la dirección marcada como principal se preselecciona automáticamente en el flujo de checkout.
RQF48: El usuario puede solicitar el restablecimiento de contraseña mediante un código de 6 dígitos enviado a su correo registrado con vigencia de 5 minutos; el servidor retorna una respuesta genérica de éxito independientemente de si el correo existe o no, para no exponer información sobre usuarios registrados.
3.7.2 No funcionales
RQNF15: Los endpoints de perfil y de gestión de direcciones validan el token JWT en el servidor y limitan el acceso y modificación exclusivamente a los datos del usuario identificado por dicho token.
3.7.3 Interfaz
RQI11: La vista de perfil muestra la inicial del nombre del usuario, la fecha de registro y permite editar los datos personales con validación de campos obligatorios y mensajes de confirmación o error visibles.
RQI12: La sección de direcciones presenta las direcciones guardadas indicando cuál es la principal, con controles para establecer como principal, editar y eliminar cada dirección, además de un formulario para agregar una nueva.


Interfaces Externas
Interfaz de Usuario
La Interfaz de Usuario del sistema será desarrollada utilizando Angular bajo el enfoque de aplicación web de página única (SPA), permitiendo navegación fluida sin recargas completas y garantizando una experiencia dinámica y eficiente. La interfaz estará diseñada bajo principios de usabilidad, claridad visual y accesibilidad, priorizando que los usuarios puedan buscar, filtrar, visualizar y adquirir autopartes de manera sencilla e intuitiva. En todas las vistas del sistema se mostrará una barra de navegación superior fija que incluirá el logotipo del sistema con redirección a la página de inicio, enlaces hacia las secciones principales como Inicio, Catálogo y Mis pedidos (cuando el usuario esté autenticado), así como las opciones de Iniciar sesión, Registrarse o Cerrar sesión según corresponda al estado del usuario. Además, se mostrará permanentemente un icono de carrito de compras con un indicador numérico dinámico que refleje la cantidad de productos agregados y permita acceder directamente al resumen del carrito.
El sistema incorporará una barra de búsqueda visible en la sección del catálogo y accesible desde la página principal, permitiendo a los usuarios ingresar términos relacionados con nombre del producto, marca, categoría o código identificador. La búsqueda podrá ejecutarse mediante botón o en tiempo real mientras el usuario escribe, mostrando resultados filtrados dinámicamente sin recargar la página. En caso de no encontrarse coincidencias, el sistema mostrará un mensaje claro indicando que no existen resultados para el criterio ingresado. Los resultados se ordenarán por relevancia o según el criterio seleccionado por el usuario.
La interfaz incluirá funcionalidades de filtrado de productos para facilitar la localización de autopartes específicas. En versión de escritorio, los filtros estarán disponibles en un panel lateral visible dentro del catálogo, mientras que en dispositivos móviles se accederá a ellos mediante un icono de filtrado que desplegará un panel lateral emergente. Los filtros permitirán seleccionar categorías, marcas, rangos de precio y disponibilidad de inventario, así como opciones de ordenamiento por precio ascendente, precio descendente, productos más recientes o más vendidos. Los filtros podrán combinarse entre sí y se aplicarán dinámicamente sin recarga de página, actualizando los resultados de forma inmediata.
Los productos se presentarán en formato de tarjetas organizadas en una cuadrícula adaptable al tamaño de pantalla. Cada tarjeta mostrará la imagen del producto, nombre, marca, precio destacado, indicador de disponibilidad y un botón visible para agregar al carrito, además de una opción para acceder a información detallada. Al seleccionar un producto, el sistema mostrará una vista detallada que incluirá imágenes ampliadas, descripción técnica completa, especificaciones, compatibilidad, precio unitario, cantidad disponible en inventario, selector de cantidad a comprar y un botón de acción prominente para agregar al carrito. Esta vista permitirá regresar al catálogo conservando los filtros previamente aplicados.
El carrito de compras mostrará un resumen estructurado de los productos seleccionados, incluyendo imagen reducida, nombre, precio unitario, cantidad editable, subtotal por producto y total general acumulado con cálculo de impuestos correspondiente. Las modificaciones en cantidad actualizarán automáticamente los totales en tiempo real. Desde esta vista, el usuario podrá eliminar productos o proceder a confirmar la compra mediante un botón claramente destacado.
Los formularios de registro e inicio de sesión estarán organizados de manera vertical, con campos claramente etiquetados y validaciones visibles en caso de errores como campos vacíos, formato incorrecto o credenciales inválidas. Los mensajes de confirmación o error serán claros y comprensibles. Una vez autenticado, el usuario podrá acceder a la sección Mis pedidos, donde visualizará un historial con fecha, total pagado, estado del pedido y opción para consultar detalles o descargar el recibo en formato XML.
La interfaz será completamente responsiva, adaptándose automáticamente a diferentes tamaños de pantalla y resoluciones. En dispositivos móviles se utilizará un menú tipo hamburguesa para la navegación principal, los filtros estarán disponibles mediante panel desplegable y los botones de acción tendrán dimensiones adecuadas para interacción táctil. Se garantizará contraste adecuado de colores, legibilidad de textos, tiempos de respuesta rápidos y una disposición clara de los elementos para asegurar una experiencia consistente y eficiente en cualquier dispositivo.

Interfaz de Base de Datos
El sistema se conectará a una base de datos relacional MySQL mediante el backend desarrollado en Node.js con Express. La comunicación con la base de datos se realizará a través de consultas SQL seguras y estructuradas, utilizando controladores específicos para cada entidad del sistema.
La base de datos almacenará información organizada en tablas como usuarios, productos, categorías, pedidos y detalle_pedido, manteniendo relaciones mediante claves primarias y foráneas para garantizar la integridad de los datos.
Las consultas SQL estarán optimizadas para minimizar tiempos de respuesta, utilizando índices en campos clave como identificadores de usuario y producto. Además, el sistema implementará validaciones tanto en frontend como en backend para evitar inyecciones SQL y accesos no autorizados.
La conexión a la base de datos se realizará mediante variables de entorno configuradas en el servidor, asegurando que las credenciales no estén expuestas en el código fuente

Interfaz de Recibos XML
Al confirmar una compra, el sistema generará un comprobante de pedido en formato XML estructurado bajo el nodo principal <recibo>. Este archivo incluirá información clave mediante elementos como <folio>, <fecha>, <cliente>, <direccion>, <entrega>, <pago>, así como los cálculos financieros en <subtotal>, <iva> (con su respectivo atributo de porcentaje) y <total>.
Cada recibo XML detalla la transacción mediante un contenedor <items>, que agrupa cada <item> adquirido. Para cada producto se especifica su <id>, <nombre>, <categoria>, <descripcion>, <cantidad>, <precioUnitario> e <importe>, garantizando una trazabilidad completa desde los datos del cliente hasta el desglose individual de los artículos.
El sistema validará la estructura del archivo XML antes de su almacenamiento o envío, asegurando que cumpla con el formato definido y mantenga coherencia en los datos numéricos. En caso de que el proyecto evolucione hacia facturación electrónica formal, la estructura podrá adaptarse para cumplir con los lineamientos fiscales vigentes en México.

Interfaz Administrativa
El sistema contará con un panel de administración de inventario accesible exclusivamente para usuarios con rol `admin` a través de la ruta `/admin/inventario`. La interfaz presentará una tabla completa del catálogo de productos con columnas para nombre, marca, modelo, tipo de pieza, precio, stock e imagen, acompañada de controles de edición y eliminación por cada fila. En la parte superior del panel se mostrarán tres contadores estadísticos que reflejarán en tiempo real el total de productos registrados, la cantidad de productos con disponibilidad en inventario y la cantidad de artículos agotados, actualizándose de forma automática tras cada operación sobre el catálogo.
El administrador dispondrá de un formulario integrado para crear nuevos productos o modificar los existentes, con validación de campos obligatorios (nombre y precio) y campos opcionales para marca, modelo, tipo de pieza, stock e imagen. Las acciones destructivas, como la eliminación de un producto, requerirán confirmación explícita antes de ejecutarse para evitar pérdidas accidentales de información.
El acceso al panel estará protegido tanto en el cliente, mediante una guarda de ruta que verifica el rol antes de renderizar la vista, como en el servidor, donde cada solicitud a los endpoints de administración es validada por token JWT y rol `admin` de forma independiente. El panel compartirá la barra de navegación superior y la identidad visual del sistema, pero omitirá los controles de carrito y compra propios del catálogo de clientes, presentando únicamente las herramientas de gestión propias del rol administrativo.

Requisitos de Diseño del Sistema

5.1 Arquitectura del Sistema

El sistema seguirá una arquitectura cliente-servidor de tres capas, separando claramente la presentación, la lógica de negocio y la gestión de datos, con el objetivo de garantizar escalabilidad, seguridad y mantenibilidad.
La capa de presentación estará desarrollada utilizando Angular y TypeScript, permitiendo una interfaz dinámica, responsiva y estructurada mediante componentes reutilizables. Esta capa será responsable de la interacción con el usuario, validaciones básicas en formularios y consumo de servicios mediante solicitudes HTTP hacia el servidor.
La capa de lógica de negocio estará implementada en Node.js utilizando el framework Express. El backend gestionará las solicitudes provenientes del frontend, aplicará validaciones, controlará la autenticación mediante JSON Web Tokens (JWT), administrará el inventario, procesará pedidos y coordinará la integración con la pasarela de pago externa.
La capa de datos estará compuesta por una base de datos relacional MySQL, donde se almacenarán los registros de usuarios, productos, inventario y pedidos, asegurando integridad referencial mediante claves primarias y foráneas.
El sistema se alojará en Google Cloud Platform, utilizando servicios de infraestructura en la nube que permiten implementar HTTPS mediante certificados SSL administrados, garantizando la seguridad en la transmisión de datos.

5.2 Diagrama de Componentes

Frontend (Angular, TypeScript): Interfaz de usuario de la tienda virtual. Incluye los componentes del catálogo de autopartes, buscador por vehículo, carrito de compras, formularios de registro e inicio de sesión, y panel administrativo. Se encarga del consumo de la API REST mediante servicios HTTP.
Backend (Node.js, Express): Servidor encargado de la lógica de negocio. Gestiona autenticación, validación de datos, procesamiento de pedidos, actualización de inventario y comunicación con la base de datos MySQL.
Módulo de Autenticación y Seguridad (JWT y bcrypt): Subcomponente del backend responsable de la generación y validación de tokens de acceso, así como del cifrado de contraseñas para proteger la información de los usuarios.
Integración con Pasarela de Pago: Componente externo encargado de procesar transacciones electrónicas de forma segura, cumpliendo con estándares de seguridad financiera.
Base de Datos (MySQL): Sistema de almacenamiento estructurado que gestiona tablas de usuarios, productos, inventario y pedidos, asegurando consistencia y disponibilidad de la información.
Infraestructura en la Nube (Google Cloud Platform): Entorno de alojamiento del sistema, responsable de la disponibilidad, escalabilidad básica, respaldo de datos y certificación SSL para comunicaciones seguras.


	
	Mapa de navegación:



Casos de uso

Caso de uso - Administrador (Inventario)

```plantuml
@startuml
left to right direction
skinparam packageStyle rectangle
skinparam actorStyle awesome
skinparam usecase {
  BackgroundColor #f5f3ff
  BorderColor #7c3aed
  ArrowColor #6d28d9
}
skinparam actor {
  BackgroundColor #ede9fe
  BorderColor #7c3aed
}

actor "Administrador" as admin

rectangle "Panel de Administración de Inventario" {
  usecase "Acceder al panel\nde inventario" as UC_ACCESO
  usecase "Ver listado\nde productos" as UC_VER
  usecase "Ver estadísticas\n(total / en stock / agotados)" as UC_STATS
  usecase "Crear producto" as UC_CREATE
  usecase "Editar producto" as UC_EDIT
  usecase "Eliminar producto" as UC_DELETE
  usecase "Confirmar\neliminación" as UC_CONFIRM
  usecase "Cerrar sesión" as UC_LOGOUT
}

admin --> UC_ACCESO
admin --> UC_VER
admin --> UC_STATS
admin --> UC_CREATE
admin --> UC_EDIT
admin --> UC_DELETE
admin --> UC_LOGOUT
UC_ACCESO .> UC_VER : <<include>>
UC_VER .> UC_STATS : <<include>>
UC_DELETE .> UC_CONFIRM : <<include>>
@enduml
```

Caso de uso - Mi Perfil

```plantuml
@startuml
left to right direction
skinparam packageStyle rectangle
skinparam actorStyle awesome
skinparam usecase {
  BackgroundColor #f0fdf4
  BorderColor #16a34a
  ArrowColor #15803d
}
skinparam actor {
  BackgroundColor #dcfce7
  BorderColor #16a34a
}

actor "Usuario\nAutenticado" as user

rectangle "Gestión de Perfil" {
  usecase "Ver perfil" as UC_VER
  usecase "Editar datos personales\n(nombre, apellido, teléfono)" as UC_EDIT
  usecase "Ver direcciones\nguardadas" as UC_VER_DIR
  usecase "Agregar dirección" as UC_ADD_DIR
  usecase "Editar dirección" as UC_EDIT_DIR
  usecase "Eliminar dirección" as UC_DEL_DIR
  usecase "Marcar dirección\ncomo principal" as UC_PRINCIPAL
  usecase "Recuperar contraseña\n(código por correo)" as UC_RESET
}

user --> UC_VER
user --> UC_EDIT
user --> UC_VER_DIR
user --> UC_ADD_DIR
user --> UC_EDIT_DIR
user --> UC_DEL_DIR
user --> UC_PRINCIPAL
user --> UC_RESET
UC_VER .> UC_EDIT : <<extend>>
UC_VER .> UC_VER_DIR : <<include>>
UC_VER_DIR .> UC_ADD_DIR : <<extend>>
UC_VER_DIR .> UC_EDIT_DIR : <<extend>>
UC_VER_DIR .> UC_DEL_DIR : <<extend>>
UC_VER_DIR .> UC_PRINCIPAL : <<extend>>
@enduml
```



Diagramas de Clases
Módulo Checkout

Módulo Carrito

Módulo Sistema de pagos


Módulo Logística/Gestión de pedidos












Modulo Clientes (facturación)



Modelo Relacional







Maquetados:

Vista Iniciar sesión




Vista Crear Cuenta



Vista Catálogo





Vista verificar correo



Vista carrito


Vista Mis compras



Vista Checkout - paso Entrega



Vista Checkout - paso Pago



Vista Checkout - Compra Confirmada



