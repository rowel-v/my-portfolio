import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { ContactService } from '../../services/contact-service/contact-service';
import { heroEnvelope } from '@ng-icons/heroicons/outline';

@Component({
  selector: 'app-footer',
  imports: [NgOptimizedImage, NgIcon, HlmAvatarImports],
  providers: [provideIcons({ heroEnvelope })],
  templateUrl: './footer.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected myContact = inject(ContactService);
  protected readonly currentYear = new Date().getFullYear();
}
