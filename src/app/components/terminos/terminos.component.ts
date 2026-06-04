import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

const TERMINOS_MD = `TÉRMINOS Y CONDICIONES DE USO DE AUTOPARTES ESCOTIERREZ
Versión 2.0 — Última actualización: 13 de abril de 2026

Los presentes Términos y Condiciones de Uso (en adelante, los "Términos") constituyen un acuerdo legal vinculante y obligatorio entre cualquier persona física o moral que acceda, navegue, utilice o realice transacciones dentro de la plataforma digital, aplicaciones móviles o sitios web asociados (en adelante, el "Usuario") y AUTOPARTES ESCOTIERREZ (en adelante, la "Empresa").

El acceso, navegación o utilización de la plataforma por parte del Usuario implica su consentimiento expreso, pleno y sin reservas de todas y cada una de las disposiciones contenidas en este documento, así como de cualquier política de privacidad, aviso legal o lineamiento complementario que la Empresa publique. En caso de que el Usuario no esté de acuerdo con la totalidad de los presentes Términos, deberá abstenerse inmediatamente de utilizar la plataforma, abandonar el sitio y no realizar ninguna transacción comercial, ya que la continuación en el uso del sitio se interpretará como una aceptación tácita de estos lineamientos.

## 1. OBJETO, ALCANCE Y NATURALEZA DEL SERVICIO

La Empresa pone a disposición una infraestructura tecnológica de comercio electrónico avanzada, diseñada bajo un modelo de Aplicación de Página Única (SPA) y microservicios, especializada en la comercialización, exhibición e intermediación de autopartes, refacciones y accesorios automotrices dentro del territorio de los Estados Unidos Mexicanos. El objeto primordial de la plataforma es facilitar un entorno digital seguro donde el Usuario pueda consultar un catálogo dinámico de productos, utilizar herramientas de búsqueda especializada mediante parámetros técnicos (como marca, modelo, año y número de parte), gestionar órdenes de compra personalizadas, realizar pagos electrónicos a través de pasarelas certificadas y dar seguimiento logístico a sus pedidos en tiempo real.

La naturaleza de la intervención de la Empresa puede variar según la operación: actuará como **Proveedor Directo** cuando los productos comercializados formen parte de su inventario propio, asumiendo las obligaciones correspondientes a la compraventa; o bien, como **Intermediario Tecnológico** cuando su función se limite a facilitar la conexión y transacción entre terceros proveedores y el Usuario final. El Usuario reconoce y acepta que el uso de la plataforma no crea, en ningún caso, una relación de sociedad, mandato, franquicia o relación laboral entre la Empresa y el Usuario, limitándose exclusivamente a la prestación de servicios digitales y comerciales aquí descritos.

## 2. REGISTRO, CUENTA Y CAPACIDAD LEGAL

### 2.1 Capacidad Legal

Los servicios de la plataforma están reservados exclusivamente para personas que tengan capacidad legal para contratar y obligarse según la legislación civil y mercantil vigente en México. Queda estrictamente prohibido el uso de la plataforma y el registro de cuentas por parte de menores de edad que no cuenten con la debida representación legal, personas que hayan sido declaradas legalmente incapaces por sentencia judicial, o Usuarios que hayan sido suspendidos o inhabilitados permanentemente por la Empresa debido a incumplimientos previos de estos Términos.

### 2.2 Registro de Cuenta y Veracidad de Información

Para acceder a funcionalidades críticas, como la ejecución de compras o el historial de pedidos, el Usuario deberá completar un proceso de registro proporcionando información veraz, precisa y vigente en todos los campos requeridos. Es obligación del Usuario mantener dicha información actualizada en todo momento. La Empresa se reserva el derecho de solicitar documentación oficial adicional para validar la identidad del Usuario o la veracidad de los datos fiscales proporcionados, pudiendo suspender o cancelar de forma definitiva aquellas cuentas que presenten inconsistencias, información falsa o indicios de suplantación de identidad.

### 2.3 Seguridad, Cifrado y Responsabilidad de la Cuenta

Cada cuenta creada es personal, única e intransferible, quedando prohibida su venta, cesión o préstamo a terceros. El acceso se protege mediante protocolos de seguridad informática rigurosos, incluyendo el cifrado de contraseñas mediante el algoritmo **bcrypt**, lo que garantiza que las claves sean ilegibles incluso para el personal administrativo de la Empresa. El Usuario es el único responsable de mantener la confidencialidad de sus credenciales y de todas las operaciones realizadas desde su cuenta.

## 3. USO PERMITIDO Y RESTRICCIONES DE LA PLATAFORMA

El Usuario se compromete de manera irrevocable a utilizar la plataforma, sus contenidos y servicios conforme a la ley, la moral, las buenas costumbres y los presentes Términos. El uso de la plataforma debe ser estrictamente para fines lícitos relacionados con la adquisición de autopartes. Se prohíbe el uso de cualquier sistema automatizado, "bots", "spiders" o técnicas de "scraping" para extraer datos, precios o inventarios del catálogo sin autorización previa y por escrito de la Empresa.

Queda estrictamente prohibido introducir información falsa en los formularios de pago o envío, realizar ingeniería inversa sobre el código fuente (Angular/Node.js), intentar vulnerar las medidas de seguridad del servidor o interferir con el correcto funcionamiento de la infraestructura alojada en Google Cloud Platform.

## 4. CATÁLOGO, PRODUCTOS Y DISPONIBILIDAD

### 4.1 Exactitud de la Información Técnica e Imágenes

La Empresa emplea sistemas de actualización mediante archivos XML para asegurar que la información del catálogo sea lo más precisa posible. No obstante, debido a la complejidad técnica de las autopartes, el Usuario reconoce que las imágenes publicadas son exclusivamente ilustrativas y pueden presentar variaciones menores en color, acabado o empaque respecto al producto físico recibido.

### 4.2 Responsabilidad del Usuario en la Selección

Dada la naturaleza técnica de los productos, es responsabilidad absoluta del Usuario verificar la compatibilidad de la refacción con su vehículo antes de confirmar la compra. La Empresa no asumirá responsabilidad por compras incorrectas, daños mecánicos o gastos de instalación derivados de una selección errónea por parte del Usuario o de una interpretación equivocada de las especificaciones técnicas publicadas.

### 4.3 Gestión Dinámica de Inventario (Stock)

La disponibilidad de los productos se actualiza dinámicamente en la base de datos MySQL de la plataforma. El Usuario acepta que el hecho de que un producto aparezca en el catálogo no garantiza su existencia inmediata, ya que el stock puede agotarse durante el proceso de validación del pago debido a la alta demanda.

## 5. TRANSACCIONES Y PROCESAMIENTO DE PAGOS

### 5.1 Naturaleza del Procesamiento de Pagos

La Empresa actúa como un intermediario tecnológico que facilita la recaudación de fondos mediante la integración de pasarelas de pago de terceros. El Usuario reconoce que la Empresa no es una institución financiera y que la ejecución de la instrucción de pago depende de la autorización de los emisores bancarios y los proveedores de servicios de pago.

### 5.2 Estándares de Seguridad y Protocolos

Para garantizar la integridad de las transacciones, la plataforma implementa certificados de seguridad **SSL/TLS** bajo el protocolo HTTPS. La Empresa declara que no almacena, procesa ni transmite datos sensibles de tarjetas bancarias en sus propios servidores, delegando estas funciones íntegramente a proveedores de pago certificados bajo el estándar **PCI-DSS**.

### 5.3 Validación y Confirmación de Operaciones

Una operación de compra se considerará perfeccionada y válida únicamente cuando la plataforma reciba la confirmación de pago autorizado. Tras la validación, el sistema generará un comprobante digital en formato XML, el cual será enviado al correo electrónico registrado del Usuario.

### 5.4 Responsabilidad por Errores en la Instrucción

El Usuario asume la responsabilidad total por cualquier error derivado de la introducción incorrecta de datos durante el proceso de pago, tales como números de cuenta erróneos, selección de moneda equivocada o pagos duplicados.

## 6. ENVÍOS, ENTREGA Y LOGÍSTICA

La logística de entrega se realiza a través de empresas de mensajería de prestigio nacional. Los tiempos de entrega indicados en la plataforma son estimaciones basadas en condiciones normales de operación y pueden variar según la zona geográfica, el volumen del paquete o temporadas de alta demanda. Es obligación del Usuario proporcionar una dirección de entrega completa y exacta, así como asegurar que haya una persona autorizada para recibir el paquete.

## 7. DEVOLUCIONES, GARANTÍAS Y RECLAMOS

### 7.1 Políticas de Garantía del Fabricante

Todos los productos comercializados cuentan exclusivamente con la garantía otorgada por el fabricante original. La garantía cubre defectos de fabricación, pero queda automáticamente invalidada si la pieza presenta signos de instalación incorrecta, manipulación técnica inadecuada por personal no calificado, o modificaciones estructurales.

### 7.2 Derecho y Condiciones de Devolución

El Usuario podrá solicitar la devolución de un producto dentro del plazo establecido por la Ley Federal de Protección al Consumidor, siempre que la pieza se encuentre en su estado original, con el empaque de fábrica sin daños, sellada y sin rastros de haber sido instalada o probada.

### 7.3 Procedimiento de Reclamaciones

Para iniciar cualquier reclamo, el Usuario deberá contactar a la Empresa a través de los canales oficiales proporcionando el número de orden, fotografías de evidencia y una descripción detallada. La Empresa evaluará cada caso en un plazo razonable y emitirá una resolución conforme a derecho.

## 8. PROTECCIÓN DE DATOS PERSONALES Y PRIVACIDAD

La Empresa se compromete a tratar los datos personales del Usuario con estricto apego a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Para proteger la integridad de la sesión del Usuario, la plataforma utiliza **JSON Web Tokens (JWT)**, garantizando que cada solicitud a la API esté autenticada y autorizada de forma segura.

## 9. PROPIEDAD INTELECTUAL E INDUSTRIAL

El Usuario reconoce y acepta que todos los elementos que integran la plataforma digital de la Empresa son propiedad exclusiva de AUTOPARTES ESCOTIERREZ o de sus respectivos licenciantes. Esto incluye: el código fuente (desarrollado en Angular, Node.js y otras tecnologías), el diseño gráfico, las interfaces de usuario (UI/UX), los logotipos, nombres comerciales, eslóganes, textos, esquemas de bases de datos (MySQL), metodologías de búsqueda y algoritmos de compatibilidad.

## 10. LIMITACIÓN DE RESPONSABILIDAD

### 10.1 Fallas Tecnológicas e Infraestructura

La Empresa queda exenta de toda responsabilidad por daños derivados de fallas en el sistema, caídas de los servidores, interrupciones en el servicio de Internet del Usuario o fallas en las pasarelas de pago de terceros.

### 10.2 Transacciones y Calidad de Terceros

En aquellos casos donde la Empresa actúe como intermediario tecnológico, no garantiza la calidad, idoneidad o cumplimiento de las obligaciones de terceros proveedores.

### 10.3 Uso Indebido e Instalación

La Empresa no asume responsabilidad alguna por los daños que el Usuario o terceros puedan sufrir como consecuencia de errores al seleccionar piezas incompatibles, instalación deficiente, o uso fuera de las especificaciones del fabricante.

## 11. SUSPENSIÓN Y TERMINACIÓN DEL SERVICIO

La Empresa se reserva el derecho unilateral de suspender temporalmente o cancelar de forma definitiva la cuenta de cualquier Usuario en los siguientes supuestos:

- **Incumplimiento:** Violación de cualquier cláusula establecida en estos Términos o en las políticas anexas.
- **Actividades Ilícitas:** Indicios razonables de que la cuenta está siendo utilizada para lavado de dinero, fraude o suplantación de identidad.
- **Riesgo Operativo:** Acciones que pongan en peligro la seguridad del sistema o la integridad de la base de datos.

## 12. MODIFICACIONES A LOS TÉRMINOS Y CONDICIONES

La Empresa podrá modificar, actualizar o reformar el contenido de estos Términos en cualquier momento. Cualquier modificación entrará en vigor de manera inmediata tras su publicación en el sitio web. El uso continuado de la plataforma tras la publicación de cambios constituye la aceptación tácita de las nuevas disposiciones.

## 13. CESIÓN Y RELACIÓN ENTRE LAS PARTES

### 13.1 Prohibición de Cesión al Usuario

El Usuario no podrá ceder, transferir ni subrogar sus derechos y obligaciones derivados de estos Términos ni de su cuenta de usuario a favor de ningún tercero sin el consentimiento previo y por escrito de la Empresa.

### 13.2 Facultad de Cesión de la Empresa

La Empresa está plenamente facultada para ceder o transferir sus derechos y obligaciones, así como la titularidad de la plataforma o del contrato, a cualquier entidad que forme parte de su grupo empresarial.

### 13.3 Independencia de las Partes

La Empresa y el Usuario son partes independientes. Nada de lo contenido en estos Términos se interpretará como la creación de una sociedad, asociación en participación, relación de agencia o vínculo laboral entre los involucrados.

## 14. CANALES DE NOTIFICACIÓN Y COMUNICACIÓN

Las notificaciones que la Empresa deba realizar al Usuario se considerarán válidas si se realizan a través de:

- Envío de correo electrónico a la dirección proporcionada por el Usuario en su registro.
- Mensajes o alertas dentro de la interfaz de la plataforma (notificaciones push o banners informativos).
- Notificaciones en el panel de control de la cuenta del Usuario.

## 15. LEGISLACIÓN APLICABLE Y JURISDICCIÓN

Estos Términos se rigen e interpretan exclusivamente conforme a las leyes federales y locales aplicables en los Estados Unidos Mexicanos. En caso de que surja cualquier controversia, las partes acuerdan someterse de manera irrevocable a la jurisdicción y competencia de los tribunales civiles correspondientes.

## 16. DISPOSICIONES GENERALES

### 16.1 Divisibilidad (Nulidad Parcial)

Si cualquier cláusula o disposición de estos Términos es declarada nula, inválida o inejecutable por un tribunal competente, dicha nulidad no afectará la validez o exigibilidad de las cláusulas restantes, las cuales continuarán en pleno vigor y efecto.

### 16.2 Acuerdo Completo

Estos Términos, junto con el Aviso de Privacidad y las Políticas de Devolución publicadas, constituyen el acuerdo total y definitivo entre la Empresa y el Usuario respecto al uso de la plataforma, sustituyendo cualquier comunicación, acuerdo o propuesta anterior, ya sea verbal o escrita.`;

function mdToHtml(md: string): string {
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
    } else if (/^[-●•]\s+(.+)/.test(line)) {
      if (!inList) { out.push('<ul>'); inList = true; }
      out.push(`<li>${line.replace(/^[-●•]\s+/, '')}</li>`);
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

@Component({
  selector: 'app-terminos',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './terminos.component.html',
  styleUrl: './terminos.component.css',
})
export class TerminosComponent {
  private sanitizer = inject(DomSanitizer);

  readonly content: SafeHtml = this.sanitizer.bypassSecurityTrustHtml(mdToHtml(TERMINOS_MD));
}
