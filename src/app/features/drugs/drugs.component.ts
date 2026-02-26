import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { DrugService } from '../../services/drug.service';
import { Drug } from '../../models/drug.model';

@Component({
  selector: 'app-drugs',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule,
  ],
  templateUrl: './drugs.component.html',
  styleUrl: './drugs.component.css',
})
export class DrugsComponent implements OnInit {
  drugs: Drug[] = [];
  loading = true;
  error: string | null = null;

  private drugService = inject(DrugService);

  ngOnInit(): void {
    this.drugService.getAllDrugs().subscribe({
      next: (data) => {
        this.drugs = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load inventory. Make sure the API is running at localhost:3000.';
        this.loading = false;
      },
    });
  }
}
