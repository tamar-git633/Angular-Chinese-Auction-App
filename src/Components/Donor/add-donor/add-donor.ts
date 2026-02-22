import { Component } from '@angular/core';
import { DonorService } from '../../../Services/Donor/donor-service';
import { DonorModel } from '../../../Models/DonorModel';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-donor',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './add-donor.html',
  styleUrl: './add-donor.scss',
})
export class AddDonor {

  addDonorForm!: FormGroup;
  donorsList: DonorModel[] = [];
  newDonor: DonorModel = {} as DonorModel;

 constructor(private donorService: DonorService, private router: Router, private fb: FormBuilder) { }

  formFields = [
  {   name: 'firstName', label: 'שם פרטי', type: 'text', errorMsg: 'שדה זה הוא חובה.' },
  {   name: 'lastName', label: 'שם משפחה', type: 'text', errorMsg: 'שדה זה הוא חובה.' },
  {   name: 'userName', label: 'שם משתמש', type: 'text', errorMsg: 'שדה זה הוא חובה.' },
  {   name: 'password', label: 'סיסמה', type: 'password', errorMsg: 'שדה זה הוא חובה.' },
  {   name: 'email', label: 'אימייל', type: 'email', errorMsg: 'אימייל לא תקין, או חסר' },
  {   name: 'phone', label: 'טלפון', type: 'text' },
  ];

  ngOnInit(): void {
    this.addDonorForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      userName: ['', [Validators.required]],
      password: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
    });
    this.donorService.getDonors().subscribe(list => {
    this.donorsList = list;
  });
  }

  onSubmit() {  
    if (this.addDonorForm.valid) {
      if (this.checkDuplicate()) {
        alert("משתמש קיים במערכת. שם המשתמש תפוס.");
        return;
      }
      this.newDonor = this.addDonorForm.value;
      this.donorService.addDonor(this.newDonor).subscribe({
        next: (data) => {
          console.log('Donor added successfully:', data);
          this.router.navigate(['/api/donor/getAll']);
        },
        error: (error) => {
          console.error('Error adding donor:', error);
        }
      });
    } else {
      console.error('Form is invalid');
    }
  }
  checkDuplicate(): boolean {
    if (!this.donorsList) return false;
    const currentUserName = this.addDonorForm.get('userName')?.value;
    return this.donorsList.some(u => u.userName === currentUserName);
  }
  
}
