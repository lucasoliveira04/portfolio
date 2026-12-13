import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HeaderService } from '../../services/header/header.service';
import { LOGO, NAV_ITEMS, VERSIONS, SUPPORTED_LANGUAGES } from '../../constants/header.constants';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, TranslateModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class Header {
  constructor(
    private translate: TranslateService,
    protected headerService: HeaderService,
  ) {}

  showNav = input<boolean>(false);
  showLangSelect = input<boolean>(false);
  showDarkModeToggle = input<boolean>(false);
  alwaysShowControls = input<boolean>(false);

  readonly logo = LOGO;
  readonly navItems = NAV_ITEMS;
  readonly versions = VERSIONS;
  readonly languages = SUPPORTED_LANGUAGES;

  mobileMenuOpen = false;

  changeLanguage(lang: string): void {
    this.translate.use(lang);
  }

  scrollToSection(fragment: string): void {
    const el = document.getElementById(fragment);
    if (!el) return;
    const headerHeight = 72;
    const top = el.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleDarkMode(): void {
    const html = document.documentElement;
    html.classList.toggle('dark');
    localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
}
