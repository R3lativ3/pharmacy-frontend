import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  stats = [
    { label: 'Total Drugs',   value: '—', icon: 'medication',   color: '#00897b', bg: '#e0f2f1' },
    { label: 'Low Stock',     value: '—', icon: 'warning',      color: '#f9a825', bg: '#fff8e1' },
    { label: 'Total Value',   value: '—', icon: 'attach_money', color: '#1e88e5', bg: '#e3f2fd' },
    { label: 'Manufacturers', value: '—', icon: 'business',     color: '#8e24aa', bg: '#f3e5f5' },
  ];
}
