import { Component } from '@angular/core';
import { AboutMe } from './features/content/about-me/about-me';
import { WhatICanBuild } from './features/content/what-i-can-build/what-i-can-build';
import { MyProjects } from './features/content/my-project/my-projects';
import { MyTechstack } from './features/content/my-techstack/my-techstack';
import { ContactMe } from './features/content/contact-me/contact-me';
import { Footer } from './features/footer/footer';
import { BackToTop } from './features/content/back-to-top/back-to-top';
import { ScrollReveal } from './shared/scroll-reveal/scroll-reveal';
import { ProjectShowcaseCard } from './features/content/my-project/project-showcase-card/project-showcase-card';

@Component({
  selector: 'app-root',
  imports: [
    AboutMe,
    WhatICanBuild,
    MyProjects,
    MyTechstack,
    ContactMe,
    Footer,
    BackToTop,
    ScrollReveal,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
