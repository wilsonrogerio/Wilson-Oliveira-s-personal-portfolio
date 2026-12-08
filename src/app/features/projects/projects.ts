import { Component, computed, inject, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { ProjectsService } from '../../core/services/projects.service';

@Component({
  selector: 'app-projects',
  imports: [LucideAngularModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  private readonly projectsService = inject(ProjectsService);
  readonly projects = this.projectsService.projects;
  readonly showAllProjects = signal(false);

  readonly visibleProjects = computed(() => {
    const all = this.projects();
    return this.showAllProjects() ? all : all.slice(0, 3);
  });

  toggleShowAll(): void {
    this.showAllProjects.update((show) => !show);
  }
}
