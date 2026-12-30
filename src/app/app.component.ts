import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { AlertWindowComponent } from './alert/alert.component';
import { NavbarComponent } from './navbar/navbar.component';

@Component({
  selector: 'app-hmr-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NavbarComponent, AlertWindowComponent]
})
export class AppComponent {
  title = 'Huginn // Muninn';

  private readonly mainContent = viewChild<ElementRef<HTMLElement>>('mainContent');

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.mainContent()?.nativeElement.focus());
  }
}
