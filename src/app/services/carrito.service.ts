import { Injectable, effect, inject, signal } from '@angular/core';
import { Product } from '../models/producto.model';
import { AuthService } from './auth.service';
import { PedidosService } from './pedidos.service';

export interface CartItem extends Product {
  quantity: number;
}

export interface CheckoutDetails {
  buyerName: string;
  address: string;
  deliveryMethod: string;
  paymentMethod: string;
}

export interface OrderReceipt {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  iva: number;
  total: number;
  buyerName: string;
  address: string;
  deliveryMethod: string;
  paymentMethod: string;
}

type CheckoutSource = 'cart' | 'buy-now' | null;

@Injectable({ providedIn: 'root' })
export class CarritoService {
  readonly maxItems = 100;
  private readonly ivaRate = 0.16;

  private auth = inject(AuthService);
  private pedidosService = inject(PedidosService);

  private productosSignal = signal<CartItem[]>([]);
  private checkoutItemsSignal = signal<CartItem[]>([]);
  private checkoutSourceSignal = signal<CheckoutSource>(null);
  private lastOrderSignal = signal<OrderReceipt | null>(null);
  private cartMessageSignal = signal('');

  productos = this.productosSignal.asReadonly();
  checkoutItems = this.checkoutItemsSignal.asReadonly();
  lastOrder = this.lastOrderSignal.asReadonly();
  cartMessage = this.cartMessageSignal.asReadonly();

  constructor() {
    effect(() => {
      const userId = this.auth.user()?.id ?? null;
      this.productosSignal.set(this.loadCart(userId));
      this.checkoutItemsSignal.set([]);
      this.checkoutSourceSignal.set(null);
      this.lastOrderSignal.set(null);
    });
  }

  private cartKey(userId: number | null = this.currentUserId()): string {
    return userId != null ? `cart.${userId}` : 'cart.guest';
  }

  private currentUserId(): number | null {
    return this.auth.user()?.id ?? null;
  }

  private loadCart(userId: number | null): CartItem[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      const raw = localStorage.getItem(this.cartKey(userId));
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private persistCart(items: CartItem[]): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(this.cartKey(), JSON.stringify(items));
    } catch {
      // ignore
    }
  }

  agregar(producto: Product) {
    if (this.totalItems() >= this.maxItems) {
      this.notify(`El carrito admite hasta ${this.maxItems} productos.`);
      return;
    }
    this.productosSignal.update(lista => this.upsertItem(lista, producto, 1));
    this.persistCart(this.productosSignal());
    this.notify('Producto agregado al carrito.');
  }

  comprarAhora(producto: Product) {
    this.checkoutItemsSignal.set([{ ...producto, quantity: 1 }]);
    this.checkoutSourceSignal.set('buy-now');
  }

  prepararCheckoutDesdeCarrito() {
    this.checkoutItemsSignal.set(this.productosSignal().map(item => ({ ...item })));
    this.checkoutSourceSignal.set('cart');
  }

  quitar(id: number) {
    this.productosSignal.update(lista => lista.filter(p => p.id !== id));
    this.persistCart(this.productosSignal());
  }

  quitarEnIndice(index: number) {
    this.productosSignal.update(lista => lista.filter((_, i) => i !== index));
    this.persistCart(this.productosSignal());
  }

  actualizarCantidad(id: number, quantity: number) {
    const requestedQuantity = Math.max(1, Math.floor(Number(quantity) || 1));
    const item = this.productosSignal().find(p => p.id === id);
    const stockMax = item?.stock ?? this.maxItems;
    const otherItemsCount = this.productosSignal()
      .filter(p => p.id !== id)
      .reduce((acc, p) => acc + (p.quantity || 1), 0);
    const cartMax = this.maxItems - otherItemsCount;
    const normalizedQuantity = Math.min(requestedQuantity, stockMax, cartMax);

    if (requestedQuantity > normalizedQuantity) {
      if (requestedQuantity > stockMax) {
        this.notify(`Solo hay ${stockMax} unidades disponibles de este producto.`);
      } else {
        this.notify(`El carrito admite hasta ${this.maxItems} productos.`);
      }
    }

    this.productosSignal.update(lista =>
      lista.map(p => p.id === id ? { ...p, quantity: normalizedQuantity } : p)
    );
    this.persistCart(this.productosSignal());

    if (this.checkoutSourceSignal() === 'cart') {
      this.prepararCheckoutDesdeCarrito();
    }
  }

  incrementar(id: number) {
    const item = this.productosSignal().find(producto => producto.id === id);
    this.actualizarCantidad(id, (item?.quantity || 1) + 1);
  }

  decrementar(id: number) {
    const item = this.productosSignal().find(producto => producto.id === id);
    this.actualizarCantidad(id, Math.max(1, (item?.quantity || 1) - 1));
  }

  vaciar() {
    this.productosSignal.set([]);
    this.persistCart([]);
  }

  totalItems(): number {
    return this.productosSignal().reduce((acc, p) => acc + (p.quantity || 1), 0);
  }

  total(): number {
    return this.productosSignal().reduce((acc, p) => acc + p.price * (p.quantity || 1), 0);
  }

  checkoutTotal(): number {
    return this.getActiveCheckoutItems().reduce((acc, p) => acc + p.price * (p.quantity || 1), 0);
  }

  registrarCompra(details: CheckoutDetails): OrderReceipt | null {
    if (this.getActiveCheckoutItems().length === 0) return null;

    const receipt = this.buildReceipt(details);
    this.lastOrderSignal.set(receipt);

    // Guardar en BD (fire-and-forget; el historial de compras se lee desde la API)
    this.pedidosService.crearPedido({
      total: receipt.total,
      items: receipt.items.map(item => ({
        producto_id: item.id,
        cantidad: item.quantity || 1,
        precio_unitario: item.price,
      })),
    }).subscribe({
      error: (e) => console.error('Error al guardar pedido en BD:', e),
    });

    if (this.checkoutSourceSignal() === 'cart') {
      this.vaciar();
    }

    this.checkoutItemsSignal.set([]);
    this.checkoutSourceSignal.set(null);

    return receipt;
  }

  buildReceiptXml(receipt?: OrderReceipt): string | null {
    const order = receipt ?? this.buildReceipt({
      buyerName: 'PUBLICO EN GENERAL',
      address: 'No especificada',
      deliveryMethod: 'Entrega estandar',
      paymentMethod: 'No especificado',
    });

    if (order.items.length === 0) return null;

    // Calcular montos desde los conceptos para consistencia interna (precio incluye IVA)
    const conceptos = order.items.map(item => {
      const qty = item.quantity || 1;
      const valorUnitario = item.price / (1 + this.ivaRate);
      const importe = parseFloat((valorUnitario * qty).toFixed(2));
      const ivaImporte = parseFloat((importe * this.ivaRate).toFixed(2));
      return { item, qty, valorUnitario, importe, ivaImporte };
    });

    const subTotal = parseFloat(conceptos.reduce((s, c) => s + c.importe, 0).toFixed(2));
    const totalIva = parseFloat(conceptos.reduce((s, c) => s + c.ivaImporte, 0).toFixed(2));
    const total = parseFloat((subTotal + totalIva).toFixed(2));

    const fecha = this.formatCfdiDate(order.createdAt);
    const formaPago = this.mapFormaPago(order.paymentMethod);
    const receptorNombre = this.escapeXml(
      (order.buyerName?.trim().toUpperCase() || 'PUBLICO EN GENERAL')
    );

    const lines: string[] = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<cfdi:Comprobante',
      '  xmlns:cfdi="http://www.sat.gob.mx/cfd/4"',
      '  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"',
      '  xsi:schemaLocation="http://www.sat.gob.mx/cfd/4 http://www.sat.gob.mx/sitio_internet/cfd/4/cfdv40.xsd"',
      '  Version="4.0"',
      '  Serie="AP"',
      `  Folio="${this.escapeXml(order.id)}"`,
      `  Fecha="${fecha}"`,
      '  Sello=""',
      `  FormaPago="${formaPago}"`,
      '  NoCertificado="00000000000000000000"',
      '  Certificado=""',
      `  SubTotal="${subTotal.toFixed(2)}"`,
      '  Moneda="MXN"',
      '  TipoCambio="1"',
      `  Total="${total.toFixed(2)}"`,
      '  TipoDeComprobante="I"',
      '  Exportacion="01"',
      '  MetodoPago="PUE"',
      '  LugarExpedicion="44100">',
      '',
      '  <cfdi:Emisor',
      '    Rfc="XEXX010101000"',
      '    Nombre="AutoPartes ESCOTIERREZ SA de CV"',
      '    RegimenFiscal="601"/>',
      '',
      '  <cfdi:Receptor',
      '    Rfc="XAXX010101000"',
      `    Nombre="${receptorNombre}"`,
      '    DomicilioFiscalReceptor="44100"',
      '    RegimenFiscalReceptor="616"',
      '    UsoCFDI="G03"/>',
      '',
      '  <cfdi:Conceptos>',
    ];

    for (const { item, qty, valorUnitario, importe, ivaImporte } of conceptos) {
      lines.push(
        '    <cfdi:Concepto',
        '      ClaveProdServ="25172203"',
        `      NoIdentificacion="${item.id}"`,
        `      Cantidad="${qty}"`,
        '      ClaveUnidad="H87"',
        '      Unidad="Pieza"',
        `      Descripcion="${this.escapeXml(item.name)}"`,
        `      ValorUnitario="${valorUnitario.toFixed(6)}"`,
        `      Importe="${importe.toFixed(2)}"`,
        '      ObjetoImp="02">',
        '      <cfdi:Impuestos>',
        '        <cfdi:Traslados>',
        '          <cfdi:Traslado',
        `            Base="${importe.toFixed(2)}"`,
        '            Impuesto="002"',
        '            TipoFactor="Tasa"',
        '            TasaOCuota="0.160000"',
        `            Importe="${ivaImporte.toFixed(2)}"/>`,
        '        </cfdi:Traslados>',
        '      </cfdi:Impuestos>',
        '    </cfdi:Concepto>',
      );
    }

    lines.push(
      '  </cfdi:Conceptos>',
      '',
      `  <cfdi:Impuestos TotalImpuestosTrasladados="${totalIva.toFixed(2)}">`,
      '    <cfdi:Traslados>',
      '      <cfdi:Traslado',
      `        Base="${subTotal.toFixed(2)}"`,
      '        Impuesto="002"',
      '        TipoFactor="Tasa"',
      '        TasaOCuota="0.160000"',
      `        Importe="${totalIva.toFixed(2)}"/>`,
      '    </cfdi:Traslados>',
      '  </cfdi:Impuestos>',
      '',
      '</cfdi:Comprobante>',
      '',
    );

    return lines.join('\n');
  }

  descargarReciboXml(receipt?: OrderReceipt): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const xml = this.buildReceiptXml(receipt);
    if (!xml) return;

    const order = receipt ?? this.lastOrderSignal();
    if (!order) return;

    const blob = new Blob([xml], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const filename = `cfdi-AP-${order.id.replace(/^ORD-/, '')}.xml`;

    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();

    URL.revokeObjectURL(url);
  }

  private escapeXml(value: string | null | undefined): string {
    return (value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&apos;');
  }

  private formatCfdiDate(isoString: string): string {
    try {
      const d = new Date(isoString);
      return isNaN(d.getTime()) ? new Date().toISOString().slice(0, 19) : d.toISOString().slice(0, 19);
    } catch {
      return new Date().toISOString().slice(0, 19);
    }
  }

  private mapFormaPago(method: string): string {
    const m = (method ?? '').toLowerCase();
    if (m.includes('paypal') || m.includes('transfer') || m.includes('electr')) return '03';
    if (m.includes('efectivo') || m.includes('cash')) return '01';
    if (m.includes('débito') || m.includes('debito') || m.includes('debit')) return '28';
    if (m.includes('crédito') || m.includes('credito') || m.includes('credit') || m.includes('tarjeta')) return '04';
    return '99';
  }

  private buildReceipt(details: CheckoutDetails): OrderReceipt {
    const now = new Date();
    const total = this.checkoutTotal();
    const subtotal = total / (1 + this.ivaRate);
    const iva = total - subtotal;

    return {
      id: this.createOrderId(now),
      createdAt: now.toISOString(),
      items: this.getActiveCheckoutItems().map(item => ({ ...item })),
      subtotal,
      iva,
      total,
      ...details,
    };
  }

  private getActiveCheckoutItems(): CartItem[] {
    return this.checkoutItemsSignal().length > 0 ? this.checkoutItemsSignal() : this.productosSignal();
  }

  private upsertItem(items: CartItem[], product: Product, quantity: number): CartItem[] {
    const existing = items.find(item => item.id === product.id);
    if (!existing) {
      return [...items, { ...product, quantity }];
    }
    return items.map(item =>
      item.id === product.id ? { ...item, quantity: (item.quantity || 1) + quantity } : item
    );
  }

  private notify(message: string) {
    this.cartMessageSignal.set(message);
    setTimeout(() => {
      if (this.cartMessageSignal() === message) {
        this.cartMessageSignal.set('');
      }
    }, 2400);
  }

  private createOrderId(date: Date): string {
    const stamp = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
      String(date.getHours()).padStart(2, '0'),
      String(date.getMinutes()).padStart(2, '0'),
      String(date.getSeconds()).padStart(2, '0'),
    ].join('');
    return `ORD-${stamp}-${Math.floor(100 + Math.random() * 900)}`;
  }
}
