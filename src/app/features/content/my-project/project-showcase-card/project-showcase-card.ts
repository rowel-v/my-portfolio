import { Component, input } from '@angular/core';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { ProjectShowcase } from '../my-projects-data';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { heroArrowUpRightMini } from '@ng-icons/heroicons/mini';

@Component({
  selector: 'app-project-showcase-card',
  imports: [HlmCardImports, HlmButtonImports, HlmBadgeImports, NgIcon],
  templateUrl: './project-showcase-card.html',
  styles: ``,
  providers: [provideIcons({ heroArrowUpRightMini })],
})
export class ProjectShowcaseCard {
  project = input.required<ProjectShowcase>();
}
