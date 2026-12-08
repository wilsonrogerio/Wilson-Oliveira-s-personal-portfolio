import { isPlatformBrowser } from '@angular/common';
import { Component, computed, inject, PLATFORM_ID } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { NavigationService, SectionId } from '../../services/navigation.service';

@Component({
  selector: 'app-sidebar',
  imports: [LucideAngularModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  private readonly navigationService = inject(NavigationService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly activeSection = this.navigationService.activeSection;
  readonly navItems = this.navigationService.navItems;
  readonly isMobileMenuOpen = this.navigationService.isMobileMenuOpen;

  readonly activeSectionLabel = computed(
    () => this.navItems.find((item) => item.id === this.activeSection())?.label ?? 'Início'
  );

  onNavClick(sectionId: SectionId): void {
    if (isPlatformBrowser(this.platformId)) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    this.navigationService.closeMobileMenu();
  }

  toggleMenu(): void {
    this.navigationService.toggleMobileMenu();
  }

  closeMenu(): void {
    this.navigationService.closeMobileMenu();
  }
}
