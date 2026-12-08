import { Injectable, signal } from '@angular/core';

export type SectionId = 'inicio' | 'projetos' | 'sobre' | 'contato';

export interface NavItem {
  id: SectionId;
  label: string;
  icon: string;
}

@Injectable({
  providedIn: 'root',
})
export class NavigationService {
  readonly activeSection = signal<SectionId>('inicio');
  readonly isMobileMenuOpen = signal<boolean>(false);

  readonly navItems: NavItem[] = [
    { id: 'inicio', label: 'Início', icon: 'house' },
    { id: 'projetos', label: 'Projetos', icon: 'tv-minimal' },
    { id: 'sobre', label: 'Sobre', icon: 'user' },
    { id: 'contato', label: 'Contato', icon: 'mail' },
  ];

  toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }
}
