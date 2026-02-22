import { ChangeDetectorRef, Component } from '@angular/core';
import { PresentModel } from '../../../Models/PresentModel';
import { PresentService } from '../../../Services/Present/present-service';
import { CommonModule } from '@angular/common';
import { CategoryModel } from '../../../Models/CategoryModel';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { PersonService } from '../../../Services/Person/person-service';
import { BasketService } from '../../../Services/Basket/basket-service';
import { PurchaseService } from '../../../Services/Purchase/purchase-service';
import { PurchaseModel } from '../../../Models/PurchaseModel';

@Component({
  selector: 'app-present',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './present.html',
  styleUrl: './present.scss',
})
export class Present {
  presents: PresentModel[] = [];
  presentsOfCategory: PresentModel[] = [];
  isLoading: boolean = true;
  flag: boolean = false;
  categoriesList: CategoryModel[] = [];
  purchasesList: PurchaseModel[] = [];

  constructor(private presentService: PresentService, private cd: ChangeDetectorRef, private sanitizer: DomSanitizer, private router: Router,
    public personService: PersonService, private basketService: BasketService) { }

  ngOnInit(): void {
    this.loadPresents();
    this.loadCategories();
  }
  sanitizeImageUrl(url: string): SafeUrl {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  updatePresent(id: number): void {
    this.router.navigate(['/api/present/updatePresent', id]);
  }

  deletePresent(presentId: number): void {
    const isConfirmed = confirm("האם אתה בטוח שברצונך למחוק מתנה זו?");

    if (!isConfirmed) return;
    this.presentService.deletePresent(presentId).subscribe({
      next: () => {
        this.presents = this.presents.filter(p => p.id !== presentId);
        this.cd.detectChanges();
        alert("המתנה נמחקה בהצלחה.");
      },
      error: (err) => {
        console.error("פרטי השגיאה מהשרת:", err);
        const serverMessage = err.error?.message || err.error;

        if (err.status === 400 || err.status === 500) {
          alert("לא ניתן למחוק את המתנה כיוון שהיא כבר נמצאת בשימוש");
        } else {
          alert("לא ניתן לבצע את המחיקה כרגע. נסה שוב מאוחר יותר.");
        }
      }
    });
  }

  getCategoryName(categoryId: number): string {
    const category = this.categoriesList.find(c => c.id === categoryId);
    return category ? category.name : 'ללא קטגוריה';
  }

  loadCategories(): void {
    this.presentService.getCategories().subscribe({
      next: (data) => {
        this.categoriesList = data;
        this.cd.detectChanges();
      }
    });
  }

  loadPresents(): void {
    this.presentService.getPresents().subscribe({
      next: (data) => {
        this.presents = data.filter(p => p && p.name);
        this.isLoading = false;
        this.cd.detectChanges()
        console.log('הנתונים הגיעו בהצלחה:', data);
      },
      error: (error) => {
        console.error('שגיאה בשליפת נתונים', error);
        this.isLoading = false;
        this.cd.detectChanges();
      }
    });
  }
  getPresentsByCategory(categoryId: number): void {
    if (categoryId == 0) {
      this.flag = false;
    } else {
      this.presentsOfCategory = this.presents.filter(p => p.categoryId === categoryId);
      this.flag = true;
    }
  }
  onSortChange(value: string): void {
    const num = Number(value);

    switch (num) {
      case 1:
        this.presents.sort((a, b) => Number(a.price) - Number(b.price));
        this.updateDisplayLists();
        break;

      case 2:
        this.presents.sort((a, b) => Number(b.price) - Number(a.price));
        this.updateDisplayLists();
        break;

      case 3:
        this.loadPresents();
        break;

      case 4:
        this.presentService.getPopularPresents().subscribe({
          next: (data: PresentModel[]) => {
            this.presents = data;
            this.updateDisplayLists();
            this.cd.detectChanges();
          },
          error: (err) => {
            console.log("Error details:", err.error);
            alert("שגיאת שרת: " + JSON.stringify(err.error));
          }
        });
        break;
    }
  }

  private updateDisplayLists(): void {
    this.presents = [...this.presents];

    if (this.flag && this.presentsOfCategory) {
      this.presentsOfCategory = [...this.presentsOfCategory];
    }
  }
  addToBasket(personId: number, presentId: number) {
    if (!personId || personId === 0) {
      alert("שגיאה: מזהה משתמש לא תקין. נא להתחבר שוב.");
      return;
    }

    this.basketService.addToBasket(personId, presentId).subscribe({
      next: (response) => {
        console.log('סל עודכן בהצלחה:', response);
        alert("המתנה נוספה לסל!");
        this.router.navigate(['/api/basket']);
      },
      error: (error) => {
        console.error('שגיאה בהוספה לסל:', error);
        alert("חלה שגיאה בתקשורת עם השרת.");
      }
    });
  }

  getPurchasesOfPresent(presentId: number) {
    this.router.navigate(['/api/purchase', presentId]);
  }
}
