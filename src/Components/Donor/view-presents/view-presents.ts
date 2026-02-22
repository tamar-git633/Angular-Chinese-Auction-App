import { Component, OnInit, ChangeDetectorRef, Inject, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog'; 
import { PresentModel } from '../../../Models/PresentModel';
import { DonorService } from '../../../Services/Donor/donor-service';

@Component({
  selector: 'app-donors-presents',
  standalone: true,
  imports: [CommonModule, MatDialogModule], 
  templateUrl: './view-presents.html',
  styleUrl: './view-presents.scss',
})
export class ViewPresents implements OnInit {
  presentsList: PresentModel[] = [];
  isLoading = true;

  constructor(
    private donorService: DonorService,
    private cdr: ChangeDetectorRef, @Optional() @Inject(MAT_DIALOG_DATA) public data: any, @Optional() @Inject(MatDialogRef) public dialogRef: MatDialogRef<ViewPresents>) { }

  ngOnInit() {
    const donorId = this.data?.id; 
  
    if (donorId) {
      this.getDonorPresents(donorId);
    } else {
      this.isLoading = false;
      console.warn('No donor ID provided to modal');
    }
  }

  getDonorPresents(donorId: number) {
    this.isLoading = true;
    this.donorService.getDonorsPresents(donorId).subscribe({
      next: (response: PresentModel[]) => {
        this.presentsList = response;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error:', error);
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  close() {
    if (this.dialogRef) {
      this.dialogRef.close();
    }
  }
}