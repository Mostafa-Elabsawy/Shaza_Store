import { CurrencyPipe } from '@angular/common';
import {
  Component,
  DestroyRef,
  computed,
  inject,
  model,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface GalleryImage {
  src: string;
  alt: string;
  label: string;
}

interface Volume {
  id: string;
  label: string;
  price: number;
}

export interface CartItem {
  productId: string;
  volume: string;
  quantity: number;
  listPrice: number;
  salePrice: number;
  discountPercent: number;
  savings: number;
  total: number;
}

const MAX_QTY = 10;

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-details.component.html',
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
})
export class ProductDetailsComponent {
  // ---------- Outputs / two-way state ----------
  /** Two-way: `[(wishlisted)]="isInWishlist"` — parent persists it (API / service). */
  readonly wishlisted = model(false);
  readonly addedToCart = output<CartItem>();

  // ---------- Static data (replace with API data / inputs) ----------
  readonly product = {
    id: 'oud-imperial',
    name: 'Oud Impérial',
    batch: 'Batch N° 04/24',
    stock: 38,
    /** Sale discount in percent (0 = no sale). Comes from your API in a real app. */
    discountPercent: 20,
    rating: 4.9,
    reviews: 128,
  };

  readonly stars = [1, 2, 3, 4, 5];
  readonly maxQty = MAX_QTY;

  readonly images: GalleryImage[] = [
    {
      label: 'Flacon front view',
      alt: 'Front view of the emerald crystal bottle of Oud Impérial with golden lettering against a deep malachite slate surface.',
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyf8p4GghtTJz3U-Y3T-3ol3pPXdnXsC3UnipHYA-gQXRMQlJcULu-wfmZq6OaaZwZwUD8qFqmdUCoc92sF5Si7CKGfdFEVK9jFxvl1-6-UPJHFHgZuaDOszOMHUDAfdC_Jsi-MFM0mMtuwRjhSLs5IWWRBUWUAS_OwuDGlybTljuSOs_Ht0ikAR5dR3iR9AiEJwNiv4u9oU-26HFExc7LB9YsRrAvswkPjusr7I_R43oAneyoPrIOHw',
    },
    {
      label: 'Lacquered coffret box presentation',
      alt: 'Lacquered dark emerald keepsake coffret lined with champagne velvet, the flacon cradled inside.',
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB04MOUiuGGflnuVI1RI5-_j4pm-zm569RjADSU9rQ9pu7zLOQBW2f8uQZWt0pR9lc-xfi5rKDbapCe6EsC9mm0stJNaZdbxJe_0BfmA71daBWd5omNEVAPDwuLsts7zbI4Dw2fdvy4Lt1EWiiPGYFgmFx6J-urQhzewNgjNfaYpjesMr-Xw4YkuX7911GGxvGT2PuZLn1RtBSoHV8E6vG4CWINXy44ksLIIUFd5wuxgFU1oSayAaDC3g',
    },
    {
      label: 'Turned brushed brass atomizer detail',
      alt: 'Macro of the heavy turned brushed brass atomizer cap with an engraved geometric monogram.',
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcQ_nkU7PjCHXTwBPdUYWCTym0MMuGccu2UO7sIP7I3rNOnpx0A_eWfhDlSgG9VBv2qq1C3eEALxYsUrOVV9HZviEGZV86hxAPJJMOpE8pK2hCicyq8v5IKX2dUHb8jyoPMG5TPruyPsst3xjSOMKIwy3IlnPEpmcgbnxVN3GXKJIxFRik8TusZYJcuZrI6Ot3e8C39wjCtNvpTxwCuR6NXEtn-HK1zlYHY74q02wycAKntxyP_ySR7A',
    },
    {
      label: 'Wild Assam agarwood natural resin',
      alt: 'Raw wild Assam agarwood oud resin beside dried Taif rose petals on dark velvet.',
      src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-dN76fbWKlrmN421XqCbT0UfjXshyTTpdwUcOYXz9n8IO6VBjUDRlX8sr7KJ2zQ-Q4A8UxkM46PG7t-M7ZmHI6iWKL4-w3OJduROPUeJHhxdop_0iqmLhdPeno3XkAQCKDi2WQyhoxvZDKrfjG4cBZ_K6NTK5h9YAGq6aULL5dVuEUvSCFEe5nNmdR-_ZN18Y9ZmTKzSJXMARjg65Pmzy6P00E4kjfd3pO4N6DpJKp4J_76_3uaD1qA',
    },
  ];

  readonly volumes: Volume[] = [
    { id: '50ml', label: '50 ML', price: 240 },
    { id: '100ml', label: '100 ML', price: 360 },
    { id: '250ml', label: '250 ML', price: 680 },
  ];

  // ---------- State ----------
  readonly activeImageIndex = signal(0);
  readonly lightboxOpen = signal(false);
  readonly selectedVolume = signal<Volume>(this.volumes[1]);
  readonly quantity = signal(1);

  readonly justAdded = signal(false);
  private addedTimer?: ReturnType<typeof setTimeout>;

  // ---------- Derived ----------
  readonly hasDiscount = this.product.discountPercent > 0;
  readonly activeImage = computed(() => this.images[this.activeImageIndex()]);

  /** Original (list) price of the selected volume. */
  readonly listPrice = computed(() => this.selectedVolume().price);
  /** Final price after the sale discount. */
  readonly salePrice = computed(() => this.finalPrice(this.selectedVolume()));
  readonly listTotal = computed(() => this.listPrice() * this.quantity());
  readonly total = computed(() => this.round(this.salePrice() * this.quantity()));
  readonly savings = computed(() => this.round(this.listTotal() - this.total()));

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.addedTimer));
  }

  /** Final unit price of any volume (used by the volume buttons too). */
  finalPrice(volume: Volume): number {
    return this.round(volume.price * (1 - this.product.discountPercent / 100));
  }

  private round(n: number): number {
    return Math.round(n * 100) / 100;
  }

  // ---------- Gallery ----------
  selectImage(index: number): void {
    this.activeImageIndex.set(index);
  }

  openLightbox(): void {
    this.lightboxOpen.set(true);
  }

  closeLightbox(): void {
    this.lightboxOpen.set(false);
  }

  step(delta: number): void {
    const n = this.images.length;
    this.activeImageIndex.update((i) => (i + delta + n) % n);
  }

  onKeydown(event: KeyboardEvent): void {
    if (!this.lightboxOpen()) return;
    if (event.key === 'Escape') this.closeLightbox();
    if (event.key === 'ArrowRight') this.step(1);
    if (event.key === 'ArrowLeft') this.step(-1);
  }

  // ---------- Volume & quantity ----------
  selectVolume(volume: Volume): void {
    this.selectedVolume.set(volume);
  }

  decrease(): void {
    this.quantity.update((q) => Math.max(1, q - 1));
  }

  increase(): void {
    this.quantity.update((q) => Math.min(MAX_QTY, q + 1));
  }

  // ---------- Wishlist ----------
  toggleWishlist(): void {
    this.wishlisted.update((v) => !v);
  }

  /** Material Symbols fill axis: filled heart when wishlisted. */
  fill(on: boolean): string {
    return on ? "'FILL' 1" : "'FILL' 0";
  }

  // ---------- Cart ----------
  onAddToCart(): void {
    this.addedToCart.emit({
      productId: this.product.id,
      volume: this.selectedVolume().id,
      quantity: this.quantity(),
      listPrice: this.listPrice(),
      salePrice: this.salePrice(),
      discountPercent: this.product.discountPercent,
      savings: this.savings(),
      total: this.total(),
    });
    this.justAdded.set(true);
    clearTimeout(this.addedTimer);
    this.addedTimer = setTimeout(() => this.justAdded.set(false), 2000);
  }
}
