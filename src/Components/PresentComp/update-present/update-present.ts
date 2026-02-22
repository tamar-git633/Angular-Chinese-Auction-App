import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DonorService } from '../../../Services/Donor/donor-service';
import { PresentService } from '../../../Services/Present/present-service';
import { PresentModel } from '../../../Models/PresentModel';
import { CategoryModel } from '../../../Models/CategoryModel';
import { DonorModel } from '../../../Models/DonorModel';
import { take } from 'rxjs';

@Component({
  selector: 'app-update-present',
  standalone: true, // ודאי שזה standalone אם את משתמשת ב-imports כאן
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './update-present.html',
  styleUrl: './update-present.scss',
})
export class UpdatePresent implements OnInit {
  updatePresentForm!: FormGroup;
  presentId!: number;
  base64Image: string = '';
  donorsList: DonorModel[] = [];
  categoryList: CategoryModel[] = [];

  constructor(private presentService: PresentService,
    private donorService: DonorService,
    private route: ActivatedRoute,
    private router: Router,
    private cd: ChangeDetectorRef, private fb: FormBuilder) {
  }
  formFields = [
    { name: 'name', label: 'שם מתנה', type: 'text', errorMsg: 'שם המתנה הוא שדה חובה.' },
    { name: 'description', label: 'תיאור מתנה', type: 'text', errorMsg: '' },
    { name: 'price', label: 'מחיר', type: 'number', errorMsg: 'חובה להזין מחיר.' },
    { name: 'pictureUrl', label: 'URL של התמונה', type: 'text', errorMsg: '' },
    { name: 'purchaseAmount', label: 'כמות רכישות', type: 'number', errorMsg: '' }
  ];


  ngOnInit(): void {
    this.initForm();
    this.presentId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadInitialData();
    if (this.presentId) {
      this.loadPresentToEdit();
    }
  }

  private initForm(): void {
    this.updatePresentForm = this.fb.group({
      name: ['', [Validators.required]],
      description: [''],
      price: ['', [Validators.required, Validators.min(1)]],
      pictureUrl: [''],
      categoryId: ['', [Validators.required]],
      donorId: ['', [Validators.required]]
    });
  }

  private loadInitialData(): void {
    this.presentService.getCategories().subscribe(data => this.categoryList = data);
    this.donorService.getDonors().subscribe(data => this.donorsList = data);
  }

  private loadPresentToEdit(): void {
    this.presentService.getPresents().pipe(take(1)).subscribe(presents => {
      const present = presents.find(p => p.id === this.presentId);
      if (present) {
        this.updatePresentForm.patchValue({
          name: present.name,
          description: present.description,
          price: present.price,
          pictureUrl: present.pictureUrl,
          purchaseAmount: present.purchaseAmount,
          donorId: present.donorId,
          categoryId: present.categoryId
        });
        this.base64Image = present.pictureUrl || '';
      }
    });
  }
  onSubmit() {
    if (this.updatePresentForm.valid) {
      const formValues = this.updatePresentForm.value;
      const updatedData = {
        id: this.presentId,
        name: formValues.name,
        description: formValues.description,
        price: Number(formValues.price),
        pictureUrl: formValues.pictureUrl,
        purchasesAmount: Number(formValues.purchasesAmount),
        donorId: Number(formValues.donorId),
        categoryId: Number(formValues.categoryId)
      };

      this.presentService.updatePresent(updatedData as any).subscribe({
        next: () => {
          alert('המתנה עודכנה בהצלחה!');
          this.router.navigate(['api/present/getAll']);
        },
        error: (err) => {
          console.error("שגיאת שרת:", err);
          alert('חלה שגיאה בעדכון.');
        }
      });
    }
  }
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.base64Image = reader.result as string;
        this.updatePresentForm.patchValue({ pictureUrl: this.base64Image });
      };
      reader.readAsDataURL(file);
    }
  }
  onCancel() {
    this.router.navigate(['api/present/getAll']);
  }
}
