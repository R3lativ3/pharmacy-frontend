import { Component, HostListener, OnInit, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    RouterOutlet, RouterLink, RouterLinkActive, CommonModule,
    MatSidenavModule, MatToolbarModule, MatListModule,
    MatIconModule, MatButtonModule, MatDividerModule, MatTooltipModule,
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.css',
})
export class ShellComponent implements OnInit {
  isMobile = window.innerWidth < 960;
  pageTitle = 'Drug Inventory';
  isDark = false;

  private router = inject(Router);

  ngOnInit(): void {
    // Restore saved preference
    this.isDark = localStorage.getItem('theme') === 'dark';
    this.applyTheme();

    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
    ).subscribe(() => {
      const url = this.router.url;
      if (url.includes('drugs')) this.pageTitle = 'Drug Inventory';
      else if (url.includes('dashboard')) this.pageTitle = 'Dashboard';
      else if (url.includes('reports')) this.pageTitle = 'Reports';
      else if (url.includes('settings')) this.pageTitle = 'Settings';
    });
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    document.documentElement.classList.toggle('dark-mode', this.isDark);
  }

  @HostListener('window:resize')
  onResize(): void {
    this.isMobile = window.innerWidth < 960;
  }
}
