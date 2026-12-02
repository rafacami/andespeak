import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  Injector,
  input,
  type OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { CONTACT_REPOSITORY } from '../../core/api/contact.repository';
import { EXPEDITION_REPOSITORY } from '../../core/api/expedition.repository';
import { loadForLang } from '../../core/data/load-state';
import { LanguageService } from '../../core/i18n/language.service';
import { RegionNamePipe } from '../../core/i18n/region-name.pipe';
import { INDIVIDUAL_INTEREST } from '../../core/models/contact-request';
import { LinkPipe } from '../../core/routing/link.pipe';
import { RouteKey } from '../../core/routing/route-key';
import { SITE_CONFIG } from '../../site.config';
import { PageHeroComponent } from '../../shared/layout/page-hero/page-hero';
import { ButtonComponent } from '../../shared/ui/button/button';
import { CheckboxFieldComponent } from '../../shared/ui/checkbox-field/checkbox-field';
import { ContactInfoCardComponent } from '../../shared/ui/contact-info-card/contact-info-card';
import { FieldControlDirective } from '../../shared/ui/form-field/field-control.directive';
import { FormFieldComponent } from '../../shared/ui/form-field/form-field';
import { SectionHeadingComponent } from '../../shared/ui/section-heading/section-heading';
import { StatusMessageComponent } from '../../shared/ui/status-message/status-message';

export type SubmitState = 'idle' | 'sending' | 'success' | 'error';

/** Längenlimits gegen Missbrauch; grosszügig genug für echte Anfragen. */
export const CONTACT_LIMITS = { name: 100, email: 254, phone: 40, message: 5000 } as const;

/**
 * Kontakt: Einleitung, Anfrageformular (über `ContactRepository`) und Kontaktkarten aus `site.config.ts`.
 * `?expedition=<slug>` (z. B. von der Expeditionskarte) wählt die Expedition vor.
 * TODO(content): «Antwort innerhalb von 24 Stunden» vom Auftraggeber bestätigen lassen.
 */
@Component({
  selector: 'ap-contact-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslocoPipe,
    LinkPipe,
    RegionNamePipe,
    PageHeroComponent,
    ButtonComponent,
    CheckboxFieldComponent,
    ContactInfoCardComponent,
    FieldControlDirective,
    FormFieldComponent,
    SectionHeadingComponent,
    StatusMessageComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.scss',
})
export default class ContactPage implements OnInit {
  /** Query-Parameter `?expedition=` (Router-Input-Binding) */
  readonly expedition = input<string>();

  protected readonly RouteKey = RouteKey;
  protected readonly site = SITE_CONFIG;
  protected readonly limits = CONTACT_LIMITS;
  protected readonly individual = INDIVIDUAL_INTEREST;
  protected readonly privacyMessages = { required: 'contact.form.privacyRequired' };

  private readonly contact = inject(CONTACT_REPOSITORY);
  private readonly expeditionRepo = inject(EXPEDITION_REPOSITORY);
  private readonly language = inject(LanguageService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);

  private readonly expeditions = loadForLang((lang) => this.expeditionRepo.list(lang));
  protected readonly options = computed(() => {
    const state = this.expeditions();
    return state.status === 'data' ? state.value : [];
  });

  protected readonly state = signal<SubmitState>('idle');

  protected readonly form = new FormGroup({
    firstName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(CONTACT_LIMITS.name)],
    }),
    lastName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(CONTACT_LIMITS.name)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.email,
        Validators.maxLength(CONTACT_LIMITS.email),
      ],
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(CONTACT_LIMITS.phone)],
    }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(CONTACT_LIMITS.message)],
    }),
    interest: new FormControl('', { nonNullable: true }),
    privacy: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
    /** Honeypot: für Menschen unsichtbar, Bots füllen es aus */
    website: new FormControl('', { nonNullable: true }),
  });

  ngOnInit(): void {
    const preselect = this.expedition();
    if (preselect) {
      this.form.controls.interest.setValue(preselect);
    }
  }

  protected submit(): void {
    if (this.state() === 'sending') {
      return;
    }
    // Bot erkannt: Erfolg vorspielen, nichts senden
    if (this.form.controls.website.value) {
      this.finish('success');
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusAfterRender('[aria-invalid="true"]');
      return;
    }

    const v = this.form.getRawValue();
    this.state.set('sending');
    this.contact
      .submit({
        firstName: v.firstName,
        lastName: v.lastName,
        email: v.email,
        ...(v.phone.trim() ? { phone: v.phone } : {}),
        message: v.message,
        interest: v.interest || null,
        privacyAccepted: v.privacy,
        lang: this.language.lang(),
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (result) => this.finish(result.ok ? 'success' : 'error'),
        error: () => this.finish('error'),
      });
  }

  /** Nach Erfolg: neue Anfrage mit leerem Formular. */
  protected startOver(): void {
    this.state.set('idle');
    this.focusAfterRender('input');
  }

  private finish(state: 'success' | 'error'): void {
    if (state === 'success') {
      this.form.reset();
    }
    this.state.set(state);
    this.focusAfterRender('#contact-status');
  }

  private focusAfterRender(selector: string): void {
    afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus(), {
      injector: this.injector,
    });
  }
}
