import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LinkPipe } from '../../core/routing/link.pipe';
import { RouteKey } from '../../core/routing/route-key';
import { ButtonComponent } from '../../shared/ui/button/button';
import { CertBadgeComponent } from '../../shared/ui/cert-badge/cert-badge';
import { IconComponent } from '../../shared/ui/icon/icon';

/**
 * Zertifizierung der Bergführer.
 * TODO(content): Aussagen zu IFMGA/UIAGM und ASEGUIM vom Auftraggeber bestätigen lassen.
 * «Lawinenkunde» aus dem Mockup ist bewusst weggelassen, bis geklärt ist, ob sie passt.
 * TODO(content): Foto (Bergführer auf Gletscher), echte Verbandslogos nur mit Erlaubnis.
 */
@Component({
  selector: 'ap-certification-page',
  imports: [
    RouterLink,
    TranslocoPipe,
    LinkPipe,
    ButtonComponent,
    CertBadgeComponent,
    IconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './certification.page.html',
  styleUrl: './certification.page.scss',
})
export default class CertificationPage {
  protected readonly RouteKey = RouteKey;
  protected readonly badges = ['ifmga', 'aseguim'] as const;
}
