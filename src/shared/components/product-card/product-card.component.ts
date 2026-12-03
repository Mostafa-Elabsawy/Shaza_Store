import { Component, inject, input, model, output } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../data/products';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {
  product = input.required<Product>();
  compact = input(false);
  wishlisted = model(false);

  quickAdd = output<string>();
  wishlistToggle = output<Product>();

  toggleWishlist() {
    this.wishlisted.update((v) => !v);
    this.wishlistToggle.emit(this.product());
  }
  router = inject(Router);
  route = inject(ActivatedRoute);
  navigateToDetails() {
    this.router.navigate([this.product().id], { relativeTo: this.route });
  }
}
