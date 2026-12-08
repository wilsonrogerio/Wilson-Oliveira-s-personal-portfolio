import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, Component, DestroyRef, inject, PLATFORM_ID, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Sidebar } from './core/components/sidebar/sidebar';
import { NavigationService, SectionId } from './core/services/navigation.service';
import { SeoService } from './core/services/seo.service';
import { Contact } from './features/contact/contact';
import { Home } from './features/home/home';
import { Projects } from './features/projects/projects';
import { Sobre } from './features/sobre/sobre';

const SECTION_IDS: SectionId[] = ['inicio', 'projetos', 'sobre', 'contato'];

@Component({
  selector: 'app-root',
  imports: [Sidebar, Home, Projects, Sobre, Contact, LucideAngularModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly seoService = inject(SeoService);
  private readonly navigationService = inject(NavigationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly title = signal('Wilson Oliveira');
  readonly activeSection = this.navigationService.activeSection;
  readonly showScrollTop = signal(false);

  constructor() {
    this.seoService.initTags();

    afterNextRender(() => {
      const mainEl = document.querySelector<HTMLElement>('main.main');

      const updateOnScroll = () => {
        const scrollTop = Math.max(window.scrollY, mainEl?.scrollTop ?? 0);
        this.showScrollTop.set(scrollTop > 400);

        const threshold = window.innerHeight * 0.35;
        let current: SectionId = 'inicio';

        for (const id of SECTION_IDS) {
          const rect = document.getElementById(id)?.getBoundingClientRect();
          if (rect && rect.top <= threshold) {
            current = id;
          }
        }

        const contatoRect = document.getElementById('contato')?.getBoundingClientRect();
        const atMainBottom =
          !!mainEl &&
          mainEl.scrollHeight > mainEl.clientHeight + 5 &&
          mainEl.scrollTop + mainEl.clientHeight >= mainEl.scrollHeight - 40;

        if (atMainBottom || (!!contatoRect && contatoRect.bottom <= window.innerHeight + 40)) {
          current = 'contato';
        }

        this.activeSection.set(current);
      };

      updateOnScroll();
      window.addEventListener('scroll', updateOnScroll, { passive: true });
      mainEl?.addEventListener('scroll', updateOnScroll, { passive: true });

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', updateOnScroll);
        mainEl?.removeEventListener('scroll', updateOnScroll);
      });
    });
  }

  scrollToTop(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const mainEl = document.querySelector<HTMLElement>('main.main');
    if (mainEl && mainEl.scrollHeight > mainEl.clientHeight + 5 && mainEl.scrollTop > 0) {
      mainEl.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
