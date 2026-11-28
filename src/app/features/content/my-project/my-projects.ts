import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HeaderLabel } from '../../../shared/header-label/header-label';
import { projects } from './my-projects-data';
import { ProjectShowcaseCard } from './project-showcase-card/project-showcase-card';

@Component({
  selector: 'app-my-projects',
  imports: [HlmButtonImports, HeaderLabel, ProjectShowcaseCard],
  templateUrl: './my-projects.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyProjects {
  myProjects = projects;
}
