import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DonorModel } from '../../../Models/DonorModel';
import { DonorService } from '../../../Services/Donor/donor-service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { take } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-donor',
  standalone: true, // וודא שזה מוגדר אם אתה משתמש ב-Standalone
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './update-donor.html',
  styleUrl: './update-donor.scss',
})
export class UpdateDonor implements OnInit {
  updateDonorForm!: FormGroup;
  donorId?: number;

  formFields = [
    { name: 'firstName', label: 'שם פרטי', type: 'text', errorMsg: 'שם פרטי הוא שדה חובה.' },
    { name: 'lastName', label: 'שם משפחה', type: 'text', errorMsg: 'שם משפחה הוא שדה חובה.' },
    { name: 'userName', label: 'שם משתמש', type: 'text', errorMsg: 'שם משתמש הוא שדה חובה.' },
    { name: 'password', label: 'סיסמה', type: 'password', errorMsg: 'סיסמה היא שדה חובה.' },
    { name: 'email', label: 'אימייל', type: 'email', errorMsg: 'אימייל לא תקין או חסר.' },
    { name: 'phone', label: 'טלפון', type: 'text', errorMsg: '' },
  ];

  constructor(
    private donorService: DonorService,
    private router: Router,
    private route: ActivatedRoute, 
    private fb: FormBuilder,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initForm();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.donorId = +idParam; 
      this.loadDonorToEdit();
    } else {
      console.error("No Donor ID found in URL");
    }
  }

  private initForm(): void {
    this.updateDonorForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      userName: ['', [Validators.required]],
      password: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
    });
  }

  private loadDonorToEdit(): void {
    if (!this.donorId) return;

    this.donorService.getDonors().pipe(take(1)).subscribe({
      next: (donors) => {
        const donor = donors.find(d => d.id === this.donorId);
        if (donor) {

          this.updateDonorForm.patchValue({
            firstName: donor.firstName,
            lastName: donor.lastName,
            userName: donor.userName,
            password: donor.password,
            email: donor.email,
            phone: donor.phone,
          });
          this.cd.detectChanges(); 
        }
      },
      error: (err) => console.error("שגיאה בטעינת תורמים:", err)
    });
  }

  onSubmit() {
    if (this.updateDonorForm.valid && this.donorId) {
      const updatedDonor: DonorModel = {
        ...this.updateDonorForm.value,
        id: this.donorId
      };

      this.donorService.updateDonor(updatedDonor).subscribe({
        next: () => {
          alert('פרטי התורם עודכנו בהצלחה!');
          this.router.navigate(['/api/Donor/getAll']); 
        },
        error: (err) => {
          console.error("שגיאת שרת בעדכון:", err);
          alert('חלה שגיאה בעדכון הפרטים במערכת.');
        }
      });
    } else {
      this.updateDonorForm.markAllAsTouched();
    }
  }
  onCancel() {
    this.router.navigate(['/api/Donor/getAll']);
  }
}