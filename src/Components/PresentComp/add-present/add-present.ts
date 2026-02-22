import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { PresentModel } from '../../../Models/PresentModel';
import { HttpClient } from '@angular/common/http';
import { PresentService } from '../../../Services/Present/present-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DonorModel } from '../../../Models/DonorModel';
import { DonorService } from '../../../Services/Donor/donor-service';
import { Router } from '@angular/router';
import { CategoryModel } from '../../../Models/CategoryModel';

@Component({
  selector: 'app-add-present',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-present.html',
  styleUrl: './add-present.scss',
})
export class AddPresent {
  addPresentForm!: FormGroup;
  private fb = inject(FormBuilder);
  donorsList: DonorModel[] = [];
  categoriesList: CategoryModel[] = [];
  newPresent: PresentModel = {} as PresentModel;
  base64Image: string = '';

  constructor(private presentService: PresentService, private donorService: DonorService, private cd: ChangeDetectorRef, private router: Router) { }

  formFields = [
    { name: 'name', label: 'שם מתנה', type: 'text', errorMsg: 'שדה זה הוא חובה.' },
    { name: 'description', label: 'תיאור מתנה', type: 'text' },
    { name: 'price', label: 'מחיר', type: 'number', errorMsg: 'שדה זה הוא חובה.' },
    { name: 'pictureUrl', label: 'url של התמונה', type: 'text' },
  ];

  ngOnInit(): void {
    this.addPresentForm = this.fb.group({
      name: ['', [Validators.required]],
      description: [''],
      price: ['', [Validators.required]],
      pictureUrl: [''],
      categoryId: ['', [Validators.required]],
      donorId: ['', [Validators.required]]
    });
    
    this.getDonors();
    this.presentService.getCategories().subscribe({
      next: (data) => {
        this.categoriesList = data;
        this.cd.detectChanges();
      }
    });
      if(this.categoriesList.length == 0){
          console.log("שגיאה בטעינת הקטגוריות")
        }
  }

onFileSelected(event: any) {
  const file: File = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      this.base64Image = reader.result as string;
      this.addPresentForm.patchValue({
        pictureUrl: this.base64Image
      });
    };
    reader.readAsDataURL(file);
  }
}

  getDonors() {
    this.donorService.getDonors().subscribe({
      next: (data) => {
        this.donorsList = data as DonorModel[];
      }
    });
  }
  onSubmit() {
    if (this.addPresentForm.valid) {
      const formValues = this.addPresentForm.value;
      const presentData = {
        Name: formValues.name,
        Description: formValues.description,
        Price: Number(formValues.price),
        PictureUrl: this.base64Image,
        PurchasesAmount: Number(formValues.purchasesAmount),
        DonorId: Number(formValues.donorId),
        CategoryId: Number(formValues.categoryId),
      };

      console.log("נתונים שנשלחים לשרת:", presentData);

      this.presentService.addPresent(presentData as any).subscribe({
        next: (response: any) => {
          alert('המתנה נוספה בהצלחה!');
          this.router.navigate(['api/present/getAll']);
        },
        error: (err: any) => {
          console.error("שגיאת שרת:", err);
          alert('חלה שגיאה בשמירה. בדקי את ה-Network Tab בדפדפן.');
        }
      });
    } else {
      this.addPresentForm.markAllAsTouched();
    }
  }
}
