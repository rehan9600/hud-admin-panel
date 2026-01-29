import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { OverlayScrollbars } from 'overlayscrollbars';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ThemeService } from '../../core/theme/theme.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements AfterViewInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();
  private overlayInstance: ReturnType<typeof OverlayScrollbars> | null = null;

  constructor(private elementRef: ElementRef<HTMLElement>, private themeService: ThemeService) {}

  ngAfterViewInit(): void {
    const sidebar = this.elementRef.nativeElement.querySelector('.app-sidebar') as HTMLElement | null;
    if (!sidebar) {
      return;
    }

    const applyOverlayTheme = () => {
      if (this.overlayInstance) {
        this.overlayInstance.destroy();
      }
      this.overlayInstance = OverlayScrollbars(sidebar, {
        scrollbars: { theme: this.themeService.currentTheme === 'light' ? 'os-theme-dark' : 'os-theme-light' }
      });
    };

    applyOverlayTheme();

    this.themeService.theme$.pipe(takeUntil(this.destroy$)).subscribe(() => {
      applyOverlayTheme();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.overlayInstance?.destroy();
  }
}
