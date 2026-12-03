import { Component, DestroyRef, computed, inject, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

export interface ContactMessage {
  inquiry: string;
  fullName: string;
  email: string;
  orderRef: string;
  subject: string;
  message: string;
}

export interface ContactChannel {
  key: string;
  label: string;
  value: string;
  icon: string;
  href: string;
  copyValue: string;
  note?: string;
  open: boolean;
  copy: boolean;
}

// Concierge hours — Saturday to Thursday, 10:00–20:00, Cairo time.
const OPEN_MIN = 10 * 60;
const CLOSE_MIN = 20 * 60;
const CAIRO_TZ = 'Africa/Cairo';
const MESSAGE_MAX = 1000;

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);

  /** Emits the validated message — wire it to your API / service. */
  readonly submitted = output<ContactMessage>();

  // ---------- Static content ----------
  readonly contact = {
    email: 'concierge@shaza.com',
    phone: '+20 10 2480 9130',
    whatsapp: 'https://wa.me/201024809130',
    location: 'Egypt',
    locationNote: 'Cairo Salon & Regional Concierge',
  };

  readonly channels: ContactChannel[] = [
    {
      key: 'email',
      label: 'Email',
      value: this.contact.email,
      icon: 'fa-solid fa-envelope',
      href: `mailto:${this.contact.email}`,
      copyValue: this.contact.email,
      open: true,
      copy: true,
    },
    {
      key: 'phone',
      label: 'Phone / WhatsApp',
      value: this.contact.phone,
      icon: 'fa-solid fa-phone',
      href: 'tel:+201024809130',
      copyValue: this.contact.phone,
      open: true,
      copy: true,
    },
    {
      key: 'location',
      label: 'Location',
      value: this.contact.location,
      icon: 'fa-solid fa-location-dot',
      href: 'https://maps.google.com/?q=Cairo,+Egypt',
      note: this.contact.locationNote,
      copyValue: 'Egypt — Cairo Salon & Regional Concierge',
      open: true,
      copy: true,
    },
    {
      key: 'instagram',
      label: 'Instagram',
      value: '@shaza',
      icon: 'fa-brands fa-instagram',
      href: 'https://instagram.com/shaza',
      copyValue: '@shaza',
      open: true,
      copy: false,
    },
    {
      key: 'facebook',
      label: 'Facebook',
      value: '/shaza',
      icon: 'fa-brands fa-facebook-f',
      href: 'https://facebook.com/shaza',
      copyValue: '/shaza',
      open: true,
      copy: false,
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      value: '@shaza',
      icon: 'fa-brands fa-tiktok',
      href: 'https://tiktok.com/@shaza',
      copyValue: '@shaza',
      open: true,
      copy: false,
    }
  ];

  readonly inquiryTypes = [
    { value: 'Order Inquiry', label: 'Order', icon: 'package_2' },
    { value: 'Product Information', label: 'Product', icon: 'water_drop' },
    { value: 'Fragrance Recommendations', label: 'Recommendation', icon: 'auto_awesome' },
    { value: 'Returns & Exchanges', label: 'Returns', icon: 'assignment_return' },
    { value: 'Business Collaboration', label: 'Collaboration', icon: 'handshake' },
    { value: 'Other', label: 'Other', icon: 'chat' },
  ];

  readonly schedule = [
    { key: 'Sat', day: 'Saturday', hours: '10:00 AM – 8:00 PM' },
    { key: 'Sun', day: 'Sunday', hours: '10:00 AM – 8:00 PM' },
    { key: 'Mon', day: 'Monday', hours: '10:00 AM – 8:00 PM' },
    { key: 'Tue', day: 'Tuesday', hours: '10:00 AM – 8:00 PM' },
    { key: 'Wed', day: 'Wednesday', hours: '10:00 AM – 8:00 PM' },
    { key: 'Thu', day: 'Thursday', hours: '10:00 AM – 8:00 PM' },
    { key: 'Fri', day: 'Friday', hours: 'Closed' },
  ];

  readonly promises = [
    {
      n: '01',
      icon: 'verified',
      title: 'Consultations within 24 hours',
      text: 'A personal reply from our concierge, never an automated answer.',
    },
    {
      n: '02',
      icon: 'local_shipping',
      title: 'Order tracking & courier care',
      text: 'Dedicated assistance from the atelier door to your own.',
    },
    {
      n: '03',
      icon: 'diamond',
      title: 'Bespoke gifting & private salons',
      text: 'Engraved flacons, coffrets and appointments arranged for you.',
    },
  ];

  readonly faqs = [
    {
      q: 'How can I track my order?',
      a: 'Once your flacon leaves our atelier, you will receive a dispatch email with your private courier tracking number and live delivery status. You can also follow it in your SHAZA account under My Orders.',
    },
    {
      q: 'What are your delivery options?',
      a: 'We offer climate-controlled courier delivery across Egypt within 2–3 business days, and express worldwide shipping. Orders above $200 qualify for complimentary courier delivery and a discovery coffret.',
    },
    {
      q: 'Can I return or exchange a fragrance?',
      a: 'Unopened, sealed flacons in their original presentation box may be returned or exchanged within 14 days of delivery. Every full-size fragrance also includes a complimentary sample vial to try on skin before breaking the seal.',
    },
    {
      q: 'How can I choose the right fragrance?',
      a: 'Choose “Recommendation” in the form to tell us the notes you already love, or begin with our Discovery Set to explore our extraits across seasons and occasions at your own pace.',
    },
    {
      q: 'How can I contact customer support?',
      a: 'Write to us through the form, email the concierge team, or message us on WhatsApp. We answer Saturday to Thursday, 10 AM to 8 PM Cairo time.',
    },
  ];

  // ---------- Form ----------
  readonly messageMax = MESSAGE_MAX;

  readonly form = this.fb.nonNullable.group({
    inquiry: ['Order Inquiry'],
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    orderRef: [''],
    subject: ['', Validators.required],
    message: [
      '',
      [Validators.required, Validators.minLength(10), Validators.maxLength(MESSAGE_MAX)],
    ],
  });

  private readonly inquiry = toSignal(this.form.controls.inquiry.valueChanges, {
    initialValue: 'Order Inquiry',
  });
  private readonly messageValue = toSignal(this.form.controls.message.valueChanges, {
    initialValue: '',
  });

  readonly showOrderRef = computed(() =>
    ['Order Inquiry', 'Returns & Exchanges'].includes(this.inquiry()),
  );
  readonly messageLength = computed(() => this.messageValue().length);

  readonly status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');
  readonly reference = signal('');
  readonly sentTo = signal('');

  // ---------- Concierge status (live, Cairo time) ----------
  private readonly now = signal(new Date());
  private readonly cairo = computed(() => this.cairoParts(this.now()));

  readonly today = computed(() => this.cairo().day);
  readonly isOpen = computed(() => {
    const { day, minutes } = this.cairo();
    return day !== 'Fri' && minutes >= OPEN_MIN && minutes < CLOSE_MIN;
  });
  readonly statusDetail = computed(() => {
    const { day, minutes } = this.cairo();
    if (this.isOpen()) return 'Replying now · until 8:00 PM';
    if (day !== 'Fri' && minutes < OPEN_MIN) return 'Opens today at 10:00 AM';
    if (day === 'Thu' || day === 'Fri') return 'Opens Saturday at 10:00 AM';
    return 'Opens tomorrow at 10:00 AM';
  });
  readonly cairoTime = computed(() =>
    new Intl.DateTimeFormat('en-US', {
      timeZone: CAIRO_TZ,
      hour: 'numeric',
      minute: '2-digit',
    }).format(this.now()),
  );

  // ---------- Copy to clipboard ----------
  readonly copied = signal<string | null>(null);
  private copiedTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    const tick = setInterval(() => this.now.set(new Date()), 30_000);
    inject(DestroyRef).onDestroy(() => {
      clearInterval(tick);
      clearTimeout(this.copiedTimer);
    });
  }

  private cairoParts(date: Date): { day: string; minutes: number } {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: CAIRO_TZ,
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hourCycle: 'h23',
    }).formatToParts(date);
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0';
    return { day: get('weekday'), minutes: Number(get('hour')) * 60 + Number(get('minute')) };
  }

  async copy(key: string, value: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      this.copied.set(key);
      clearTimeout(this.copiedTimer);
      this.copiedTimer = setTimeout(() => this.copied.set(null), 1800);
    } catch {
      /* clipboard unavailable — the visible link still works */
    }
  }

  // ---------- Submit ----------
  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const payload: ContactMessage = {
      ...raw,
      orderRef: this.showOrderRef() ? raw.orderRef.trim() : '',
    };

    this.status.set('sending');
    try {
      await this.send(payload);
      this.submitted.emit(payload);
      this.sentTo.set(payload.email);
      this.reference.set('SHZ-' + Math.random().toString(36).slice(2, 8).toUpperCase());
      this.status.set('sent');
    } catch {
      this.status.set('error');
    }
  }

  /** TODO: replace with a real HTTP call, e.g. `firstValueFrom(this.http.post('/api/contact', payload))`. */
  private send(_payload: ContactMessage): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, 900));
  }

  reset(): void {
    this.form.reset({ inquiry: 'Order Inquiry' });
    this.status.set('idle');
  }
}
