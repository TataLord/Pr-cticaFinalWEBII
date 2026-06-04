import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Product } from '../../../models/producto.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.css',
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() add = new EventEmitter<Product>();
  @Output() buyNow = new EventEmitter<Product>();

  private router = inject(Router);

  readonly fallbackImageUrl =
    'https://commons.wikimedia.org/wiki/Special:FilePath/Engine_oil_filter.JPG';

  viewDetail() {
    this.router.navigate(['/producto', this.product.id]);
  }

  onAdd(event: MouseEvent) {
    event.stopPropagation();
    this.add.emit(this.product);
  }

  onBuyNow(event: MouseEvent) {
    event.stopPropagation();
    this.buyNow.emit(this.product);
  }

  onImageError(event: Event) {
    const image = event.target as HTMLImageElement;
    image.src = this.fallbackImageUrl;
  }
}
