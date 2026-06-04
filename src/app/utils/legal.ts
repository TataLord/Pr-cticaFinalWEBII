export function mdToHtml(md: string): string {
  const lines = md.split('\n');
  const out: string[] = [];
  let inList = false;

  for (const raw of lines) {
    let line = raw
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

    if (/^### (.+)/.test(line)) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<h3>${line.replace(/^### /, '')}</h3>`);
    } else if (/^## (.+)/.test(line)) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<h2>${line.replace(/^## /, '')}</h2>`);
    } else if (/^# (.+)/.test(line)) {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<h1>${line.replace(/^# /, '')}</h1>`);
    } else if (/^[●○•\-]\s+(.+)/.test(line)) {
      if (!inList) { out.push('<ul>'); inList = true; }
      out.push(`<li>${line.replace(/^[●○•\-]\s+/, '')}</li>`);
    } else if (line.trim() === '') {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push('<br>');
    } else {
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<p>${line}</p>`);
    }
  }

  if (inList) out.push('</ul>');
  return out.join('\n');
}

export const TERMINOS_MD = `TÉRMINOS Y CONDICIONES DE USO DE AUTOPARTES ESCOTIERREZ
Versión 2.0 — Última actualización: 13 de abril de 2026

Los presentes Términos y Condiciones de Uso (en adelante, los "Términos") constituyen un acuerdo legal vinculante y obligatorio entre cualquier persona física o moral que acceda, navegue, utilice o realice transacciones dentro de la plataforma digital, aplicaciones móviles o sitios web asociados (en adelante, el "Usuario") y AUTOPARTES ESCOTIERREZ (en adelante, la "Empresa").

El acceso, navegación o utilización de la plataforma por parte del Usuario implica su consentimiento expreso, pleno y sin reservas de todas y cada una de las disposiciones contenidas en este documento, así como de cualquier política de privacidad, aviso legal o lineamiento complementario que la Empresa publique. En caso de que el Usuario no esté de acuerdo con la totalidad de los presentes Términos, deberá abstenerse inmediatamente de utilizar la plataforma, abandonar el sitio y no realizar ninguna transacción comercial, ya que la continuación en el uso del sitio se interpretará como una aceptación tácita de estos lineamientos.

## 1. OBJETO, ALCANCE Y NATURALEZA DEL SERVICIO

La Empresa pone a disposición una infraestructura tecnológica de comercio electrónico avanzada, diseñada bajo un modelo de Aplicación de Página Única (SPA) y microservicios, especializada en la comercialización, exhibición e intermediación de autopartes, refacciones y accesorios automotrices dentro del territorio de los Estados Unidos Mexicanos.

## 2. REGISTRO, CUENTA Y CAPACIDAD LEGAL

### 2.1 Capacidad Legal

Los servicios de la plataforma están reservados exclusivamente para personas que tengan capacidad legal para contratar y obligarse según la legislación civil y mercantil vigente en México.

### 2.2 Registro de Cuenta y Veracidad de Información

Para acceder a funcionalidades críticas, como la ejecución de compras o el historial de pedidos, el Usuario deberá completar un proceso de registro proporcionando información veraz, precisa y vigente en todos los campos requeridos.

### 2.3 Seguridad, Cifrado y Responsabilidad de la Cuenta

Cada cuenta creada es personal, única e intransferible. El acceso se protege mediante protocolos de seguridad informática rigurosos, incluyendo el cifrado de contraseñas mediante el algoritmo **bcrypt**.

## 3. USO PERMITIDO Y RESTRICCIONES DE LA PLATAFORMA

El Usuario se compromete a utilizar la plataforma conforme a la ley, la moral, las buenas costumbres y los presentes Términos. Queda estrictamente prohibido el uso de sistemas automatizados o técnicas de scraping para extraer datos sin autorización.

## 4. CATÁLOGO, PRODUCTOS Y DISPONIBILIDAD

La disponibilidad de los productos se actualiza dinámicamente en la base de datos MySQL de la plataforma. El Usuario acepta que el hecho de que un producto aparezca en el catálogo no garantiza su existencia inmediata.

## 5. TRANSACCIONES Y PROCESAMIENTO DE PAGOS

Para garantizar la integridad de las transacciones, la plataforma implementa certificados de seguridad **SSL/TLS** bajo el protocolo HTTPS. La Empresa declara que no almacena datos sensibles de tarjetas bancarias en sus propios servidores.

## 6. ENVÍOS, ENTREGA Y LOGÍSTICA

Los tiempos de entrega indicados en la plataforma son estimaciones basadas en condiciones normales de operación y pueden variar según la zona geográfica o temporadas de alta demanda.

## 7. DEVOLUCIONES, GARANTÍAS Y RECLAMOS

Todos los productos comercializados cuentan exclusivamente con la garantía otorgada por el fabricante original. El Usuario podrá solicitar la devolución dentro del plazo establecido por la Ley Federal de Protección al Consumidor.

## 8. PROTECCIÓN DE DATOS PERSONALES Y PRIVACIDAD

La Empresa se compromete a tratar los datos personales del Usuario con estricto apego a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.

## 9. PROPIEDAD INTELECTUAL E INDUSTRIAL

El Usuario reconoce que todos los elementos que integran la plataforma digital son propiedad exclusiva de AUTOPARTES ESCOTIERREZ, incluyendo el código fuente, diseño gráfico, interfaces de usuario e información técnica.

## 10. LIMITACIÓN DE RESPONSABILIDAD

La Empresa queda exenta de toda responsabilidad por daños derivados de fallas en el sistema, caídas de los servidores, interrupciones en el servicio de Internet del Usuario o fallas en las pasarelas de pago de terceros.

## 11. SUSPENSIÓN Y TERMINACIÓN DEL SERVICIO

La Empresa se reserva el derecho de suspender temporalmente o cancelar de forma definitiva la cuenta de cualquier Usuario por incumplimiento de los presentes Términos o actividades ilícitas.

## 12. MODIFICACIONES A LOS TÉRMINOS Y CONDICIONES

La Empresa podrá modificar el contenido de estos Términos en cualquier momento. Cualquier modificación entrará en vigor de manera inmediata tras su publicación en el sitio web.

## 15. LEGISLACIÓN APLICABLE Y JURISDICCIÓN

Estos Términos se rigen conforme a las leyes federales y locales aplicables en los Estados Unidos Mexicanos.`;

export const AVISO_MD = `AVISO DE PRIVACIDAD
AutoPartes ESCOTIERREZ

El presente Aviso de Privacidad regula el tratamiento de datos personales por parte de la tienda virtual de autopartes, con el fin de garantizar la privacidad y protección de los datos personales de los usuarios, en cumplimiento con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).

## 1. Identidad del Responsable

El responsable del tratamiento de los datos es la tienda virtual de autopartes desarrollada por el equipo del proyecto, integrada por Omar Alejandro Valle Plascencia y Néstor Ariel González Hinojosa, en adelante "el Responsable".

## 2. Datos Personales Recopilados

Para el correcto funcionamiento de la plataforma, el Responsable podrá solicitar y recabar los siguientes datos personales:
● Datos de identificación: Nombre completo
● Datos de contacto: Correo electrónico y número telefónico
● Datos de envío: Dirección (calle, número, colonia, ciudad, código postal)
● Datos de acceso: Contraseña almacenada de forma encriptada
● Datos de transacción: Historial de compras y pedidos
El Responsable no solicita ni trata datos personales sensibles.

## 3. Finalidad del Tratamiento de Datos

Los datos personales recabados serán utilizados para:
● Registrar y autenticar usuarios dentro de la plataforma
● Procesar pedidos y compras en línea
● Gestionar envíos y entrega de productos
● Administrar pagos electrónicos mediante pasarelas seguras
● Dar seguimiento a pedidos y brindar atención al cliente
Finalidades secundarias (el usuario puede oponerse):
● Enviar notificaciones sobre el estado de pedidos
● Informar sobre promociones y nuevos productos

## 4. Seguridad de los Datos

El Responsable implementa las siguientes medidas de seguridad:
● Uso de protocolos seguros (HTTPS)
● Encriptación de contraseñas con bcrypt
● Autenticación mediante tokens (JWT)
● Infraestructura alojada en servicios de computación en la nube
● Acceso restringido a personal autorizado

## 5. Derechos del Usuario (Derechos ARCO)

De acuerdo con la LFPDPPP, el usuario tiene derecho a ejercer en cualquier momento:
● Acceso: Conocer qué datos personales tenemos y para qué los usamos
● Rectificación: Solicitar la corrección de datos incorrectos o incompletos
● Cancelación: Solicitar la eliminación de sus datos
● Oposición: Oponerse al uso de sus datos para fines específicos
Para ejercer estos derechos, el usuario deberá enviar una solicitud a través de los medios de contacto disponibles en la plataforma.

## 6. Transferencia de Datos

Los datos personales podrán ser compartidos únicamente cuando sea necesario para:
● Procesamiento de pagos mediante pasarelas electrónicas seguras
● Servicios de envío o logística
En todos los casos se garantizará que los terceros cumplan con medidas de protección adecuadas.

## 7. Modificaciones al Aviso de Privacidad

El presente Aviso de Privacidad podrá ser modificado en cualquier momento para adaptarse a cambios legales o tecnológicos. Las actualizaciones serán publicadas en la plataforma web.

## 8. Aceptación del Aviso de Privacidad

El uso de la plataforma implica que el usuario ha leído, comprendido y aceptado los términos del presente Aviso de Privacidad.`;
