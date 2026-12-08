import { isPlatformBrowser } from '@angular/common';
import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { SectionId } from '../../core/services/navigation.service';
import { ProjectsService } from '../../core/services/projects.service';

export interface TechStack {
  name: string;
  role: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-home',
  imports: [LucideAngularModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly projectsService = inject(ProjectsService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly marqueeProjects = this.projectsService.marqueeProjects;

  readonly techStacks = signal<TechStack[]>([
    { name: 'Angular', role: 'Frontend', icon: 'code2', color: '#f43f5e' },
    { name: 'TypeScript', role: 'Linguagem', icon: 'layers', color: '#3b82f6' },
    { name: 'Node.js', role: 'Runtime', icon: 'server', color: '#22c55e' },
    { name: 'NestJS', role: 'Backend API', icon: 'cpu', color: '#ef4444' },
    { name: 'Go', role: 'Sistemas', icon: 'zap', color: '#06b6d4' },
    { name: 'PostgreSQL', role: 'Banco de Dados', icon: 'database', color: '#60a5fa' },
    { name: 'Docker', role: 'Containers', icon: 'container', color: '#38bdf8' },
    { name: 'Tailwind CSS', role: 'UI & Estilos', icon: 'dribbble', color: '#38bdf8' },
  ]);

  scrollTo(sectionId: SectionId): void {
    if (isPlatformBrowser(this.platformId)) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
