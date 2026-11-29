import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderLabel } from '../../../shared/header-label/header-label';
import { TechStack } from '../../../shared/tech-stack/tech-stack';
import { techStack } from './my-techstack-data';

@Component({
  selector: 'app-my-techstack',
  imports: [HeaderLabel, TechStack],
  templateUrl: './my-techstack.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyTechstack {
  myTechStack = techStack;
}
