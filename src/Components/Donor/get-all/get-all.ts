import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DonorModel } from '../../../Models/DonorModel';
import { DonorService } from '../../../Services/Donor/donor-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms'; 
import { ViewPresents } from '../view-presents/view-presents';

@Component({
  selector: 'app-get-all',
  standalone: true,
  imports: [CommonModule, MatDialogModule, FormsModule], 
  templateUrl: './get-all.html',
  styleUrl: './get-all.scss',
})
export class GetAll implements OnInit {
  donorsList: DonorModel[] = [];

  // משתני פילטר
  fullNameFilter: string = '';
  emailFilter: string = '';
  presentNameFilter: string = '';

  constructor(
    private donorService: DonorService, 
    private cd: ChangeDetectorRef,
    private router: Router, 
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.loadDonors();
  }

  // --- פונקציות ניהול נתונים ---

  loadDonors() {
    this.donorService.getDonors().subscribe({
      next: (data) => {
        this.donorsList = data as DonorModel[];
        this.cd.detectChanges();
      },
      error: (error) => console.error('Error fetching donors:', error)
    });
  }

  addDonor() {
    this.router.navigate(['/api/donor/add']);
  }

  updateDonor(id?: number) {
    if (id !== undefined) {
      this.router.navigate([`/api/donor/update/${id}`]);
    }
  }

  deleteDonor(id?: number) {
    if (id !== undefined && confirm('האם אתה בטוח שברצונך למחוק תורם זה?')) {
      this.donorService.deleteDonor(id).subscribe({
        next: () => this.loadDonors(),
        error: (error) => console.error('Error deleting donor:', error)
      });
    }
  }

  viewPresents(donorId: number): void {
    this.dialog.open(ViewPresents, {
      width: '800px',
      maxHeight: '90vh',
      direction: 'rtl',
      data: { id: donorId }
    });
  }

  // --- פונקציות חיפוש עם בדיקות תקינות והתראות ---

  onSearchName(): void {
    const val = this.fullNameFilter.trim();
    if (!val) {
      this.loadDonors();
      return;
    }

    // בדיקה שהוזן שם מלא (פרטי ומשפחה) עבור ה-Split בשרת
    if (!val.includes(' ')) {
      alert('יש להזין שם מלא הכולל שם פרטי ושם משפחה עם רווח ביניהם');
      return;
    }

    this.donorService.filterDonorsByName(val).subscribe({
      next: (data) => {
        // המרת אובייקט בודד למערך במידת הצורך עבור הטבלה
        this.donorsList = Array.isArray(data) ? data : [data];
        this.cd.detectChanges();
      },
      error: (err) => {
        if (err.status === 404) alert('לא נמצא תורם בשם המבוקש');
        else alert('שגיאה בחיפוש השם');
      }
    });
  }

  onSearchEmail(): void {
    const val = this.emailFilter.trim();
    if (!val) {
      this.loadDonors();
      return;
    }

    this.donorService.filterDonorByEmail(val).subscribe({
      next: (data) => {
        this.donorsList = Array.isArray(data) ? data : [data];
        this.cd.detectChanges();
      },
      error: (err) => {
        if (err.status === 404) alert('לא נמצא תורם עם כתובת האימייל הזו');
        else alert('שגיאה בחיפוש האימייל');
      }
    });
  }

  onSearchPresent(): void {
    const val = this.presentNameFilter.trim();
    if (!val) {
      this.loadDonors();
      return;
    }

    this.donorService.filterPresentByPresentName(val).subscribe({
      next: (data) => {
        this.donorsList = Array.isArray(data) ? data : [data];
        this.cd.detectChanges();
      },
      error: (err) => {
        if (err.status === 404) alert('לא נמצאו תורמים שתרמו מתנה זו');
        else alert('שגיאה בחיפוש לפי מתנה');
      }
    });
  }
clearFilters(): void {
  this.fullNameFilter = '';
  this.emailFilter = '';
  this.presentNameFilter = '';
  this.loadDonors();
  this.cd.detectChanges(); 
}
}