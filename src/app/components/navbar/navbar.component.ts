// src/app/components/navbar/navbar.component.ts
import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [MatToolbarModule, MatIconModule],
  templateUrl: `./navbar.component.html`,
  styleUrl: `./navbar.component.css`
})
// Component for the navigation bar at the top of the application, providing links and branding.
export class NavbarComponent {}
