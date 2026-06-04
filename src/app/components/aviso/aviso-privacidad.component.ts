import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

const AVISO_MD = `AVISO DE PRIVACIDAD

Resumen

1. Identidad del Responsable
El presente Aviso de Privacidad regula el tratamiento de datos personales por parte
de la tienda virtual de autopartes desarrollada por el equipo del proyecto,
integrada por Omar Alejandro Valle Plascencia y Néstor Ariel González
Hinojosa, en adelante "el Responsable", con el fin de garantizar la privacidad y
protección de los datos personales de los usuarios, en cumplimiento con la Ley
Federal de Protección de Datos Personales en Posesión de los Particulares
(LFPDPPP).

2. Datos Personales Recopilados
Para el funcionamiento de la plataforma, el Responsable podrá recopilar los
siguientes datos personales:
● Datos de identificación: Nombre completo
● Datos de contacto: Correo electrónico y número telefónico
● Datos de envío: Dirección (calle, número, colonia, ciudad, código postal)
● Datos de acceso: Usuario y contraseña (encriptada)
● Datos de transacción: Historial de compras y pedidos
Nota: No se recopilan datos personales sensibles.

3. Finalidad del Tratamiento de Datos
Los datos personales serán utilizados para las siguientes finalidades:
Finalidades primarias (necesarias):
● Registrar y autenticar usuarios dentro de la plataforma
● Procesar pedidos y compras en línea
● Gestionar envíos de productos
● Administrar pagos electrónicos mediante pasarelas seguras
● Dar seguimiento a pedidos y atención al cliente
● Mantener el control de inventario y ventas
Finalidades secundarias:
● Enviar notificaciones sobre el estado de pedidos
● Informar sobre promociones, ofertas o nuevos productos
● Mejorar la experiencia del usuario en la plataforma
El usuario puede oponerse al uso de sus datos para finalidades secundarias.

4. Seguridad de los Datos
El Responsable implementa medidas de seguridad administrativas, técnicas y físicas para proteger la información personal, tales como:
● Uso de protocolos seguros (HTTPS)
● Encriptación de contraseñas
● Autenticación mediante tokens (JWT)
● Infraestructura segura en servicios en la nube
● Acceso restringido a la información
Estas medidas buscan prevenir el acceso no autorizado, pérdida, alteración o uso indebido de los datos personales.

5. Derechos del Usuario (Derechos ARCO)
De acuerdo con la LFPDPPP, el usuario tiene derecho a ejercer en cualquier momento sus derechos ARCO:
● Acceso: Conocer qué datos personales tenemos y para qué los usamos
● Rectificación: Solicitar la corrección de datos incorrectos o incompletos
● Cancelación: Solicitar la eliminación de sus datos cuando considere que no se requieren
● Oposición: Oponerse al uso de sus datos para fines específicos
El usuario podrá ejercer estos derechos enviando una solicitud a través del medio de contacto proporcionado en la plataforma, indicando nombre del titular, derecho que desea ejercer y descripción clara de la solicitud.

6. Transferencia de Datos
Los datos personales podrán ser compartidos únicamente cuando sea necesario para:
● Procesamiento de pagos (pasarelas de pago seguras)
● Servicios de envío o logística
En todos los casos, se garantizará que terceros cumplan con medidas de protección adecuadas.

7. Modificaciones al Aviso de Privacidad
El presente Aviso de Privacidad puede ser modificado en cualquier momento para cumplir con cambios legales, técnicos o del proyecto. Las modificaciones serán notificadas a través de la plataforma web y correo electrónico (en caso de ser necesario). Se recomienda revisar periódicamente este aviso.

8. Aceptación del Aviso de Privacidad
El uso de la plataforma implica la aceptación del presente Aviso de Privacidad. En caso de no estar de acuerdo con su contenido, el usuario deberá abstenerse de proporcionar sus datos personales o utilizar los servicios ofrecidos por la plataforma.`;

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

@Component({
  selector: 'app-aviso-privacidad',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './aviso-privacidad.component.html',
  styleUrl: './aviso-privacidad.component.css',
})
export class AvisoPrivacidadComponent {
  private sanitizer = inject(DomSanitizer);

  readonly content: SafeHtml = this.sanitizer.bypassSecurityTrustHtml(mdToHtml(AVISO_MD));
}
