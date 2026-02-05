import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ThemeMode = 'dark' | 'light';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'hud-theme-mode';
  private readonly themeSubject = new BehaviorSubject<ThemeMode>(this.getStoredTheme());
  readonly theme$ = this.themeSubject.asObservable();

  get currentTheme(): ThemeMode {
    return this.themeSubject.value;
  }

  setTheme(theme: ThemeMode): void {
    this.themeSubject.next(theme);
    localStorage.setItem(this.storageKey, theme);
    this.applyTheme(theme);
    // Set cover image for all pages
    const cover = localStorage.getItem('hud-theme-cover');
    if (cover) {
      document.body.style.backgroundImage = `url('${cover}')`;
      document.body.style.backgroundSize = 'cover';
      document.body.style.backgroundRepeat = 'no-repeat';
      document.body.style.backgroundPosition = 'center';
    } else {
      document.body.style.backgroundImage = '';
    }
    document.documentElement.style.backgroundImage = document.body.style.backgroundImage;
    document.documentElement.style.backgroundSize = document.body.style.backgroundSize;
    document.documentElement.style.backgroundRepeat = document.body.style.backgroundRepeat;
    document.documentElement.style.backgroundPosition = document.body.style.backgroundPosition;
  }

  toggleTheme(): void {
    this.setTheme(this.currentTheme === 'dark' ? 'light' : 'dark');
  }

  applyTheme(theme: ThemeMode): void {
    document.body.classList.toggle('theme-light', theme === 'light');
    // Set cover image for all pages
    const cover = localStorage.getItem('hud-theme-cover');
    if (cover) {
      document.body.style.backgroundImage = `url('${cover}')`;
      document.body.style.backgroundSize = 'cover';
      document.body.style.backgroundRepeat = 'no-repeat';
      document.body.style.backgroundPosition = 'center';
    } else {
      document.body.style.backgroundImage = '';
    }
    document.documentElement.style.backgroundImage = document.body.style.backgroundImage;
    document.documentElement.style.backgroundSize = document.body.style.backgroundSize;
    document.documentElement.style.backgroundRepeat = document.body.style.backgroundRepeat;
    document.documentElement.style.backgroundPosition = document.body.style.backgroundPosition;
  }

  private getStoredTheme(): ThemeMode {
    const saved = localStorage.getItem(this.storageKey);
    return saved === 'light' ? 'light' : 'dark';
  }
}
