import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common'; // הכרחי להצגת נתונים ב-HTML
import { BasketService } from '../../Services/Basket/basket-service';
import { Router } from '@angular/router';
import { PersonService } from '../../Services/Person/person-service';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { PurchaseService } from '../../Services/Purchase/purchase-service';

@Component({
  selector: 'app-basket',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './basket.html',
  styleUrl: './basket.scss',
})
export class Basket implements OnInit {
  basketItems: any[] = [];

  constructor(
    private basketService: BasketService,
    public router: Router,
    public personService: PersonService,
    private sanitizer: DomSanitizer,
    private cdr: ChangeDetectorRef,
    public presentService: BasketService,
    private purchaseService: PurchaseService
  ) { }

  ngOnInit() {
    const personId = this.personService.getPersonId();
    if (personId) {
      this.basketService.getMyBasket(personId).subscribe({
        next: (response: any) => {
          if (response && response.id) {
            // localStorage.setItem('basketId', response.id.toString());
          }
          this.basketItems = response.presents || response;
          this.cdr.detectChanges();
        }
      })
    };
  }

  sanitizeImageUrl(url: string | undefined): SafeUrl {
    if (!url) return '';
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  calculateTotal(): number {
    return this.basketItems.reduce((total, item) => {
      const price = item.price || 0;
      const qty = item.quantity || 0;
      return total + (price * qty);
    }, 0);
  }

  removeFromBasket(personId: number, presentId: number) {
    this.basketService.removeFromBasket(personId, presentId).subscribe({
      next: () => {
        this.basketItems = this.basketItems.filter(item => item.id !== presentId);
        this.cdr.detectChanges();
        console.log('Item removed successfully');
      },
      error: (error) => console.error('Error removing item:', error)
    });
  }

  getMyBasket(personId: number) {
    this.basketService.getMyBasket(personId).subscribe({
      next: (response: any) => {
        this.basketItems = [...response];
        this.cdr.detectChanges();
        console.log('Basket items retrieved successfully', this.basketItems);
      },
      error: (error) => {
        console.error('Error retrieving basket items', error);
      }
    });
  }
  clearItemCompletely(personId: number, presentId: number) {
    const isConfirmed = confirm(
      'האם אתה בטוח שברצונך להסיר את פריט זה לגמרי מהסל?'
    );

    if (!isConfirmed) {
      return;
    }
    this.basketService.clearItemCompletely(personId, presentId).subscribe({
      next: () => {
        this.basketItems = this.basketItems.filter(
          item => item.id !== presentId
        );
        this.cdr.detectChanges();
        console.log('Item completely removed successfully');
      },
      error: (error) =>
        console.error('Error completely removing item:', error)
    });
  }


  add(item: any) {
    item.quantity++;

    this.presentService
      .addToBasket(this.personService.getPersonId()!, item.id)
      .subscribe();
  }

  remove(item: any) {
    if (item.quantity > 1) {
      item.quantity--;

      this.basketService
        .removeFromBasket(
          this.personService.getPersonId()!,
          item.id
        )
        .subscribe();
    }
    else {
      this.clearItemCompletely(
        this.personService.getPersonId()!,
        item.id
      );
    }
  }
addPurchase() {
  const personId = this.personService.getPersonId();

  if (!personId || personId === 0) {
    alert("שגיאה: מזהה משתמש לא תקין. נא להתחבר שוב.");
    return;
  }

  if (this.basketItems.length === 0) {
    alert("הסל שלך ריק. אנא הוסף מתנות לפני ביצוע הרכישה.");
    return;
  }

  const confirmed = confirm("האם אתה בטוח שאתה רוצה להמשיך את הרכישה?");
  if (!confirmed) return;

  this.basketService.getBasketId(personId).subscribe({
    next: (id: number) => {
      if (id && id > 0) {
        this.purchaseService.addPurchase(personId, id).subscribe({
          next: () => {
            alert("הרכישה בוצעה בהצלחה!");
            this.basketItems = []; 
            this.cdr.detectChanges();
            this.router.navigate(['/api/present/getAll']);
          },
          error: (err) => {
            console.error('Purchase error:', err);
            alert("אירעה שגיאה בביצוע הרכישה.");
          }
        });
      } else {
        alert("שגיאה: לא נמצא סל פעיל למשתמש זה.");
      }
    },
    error: (err) => {
      console.error('Error fetching basket ID:', err);
      alert("שגיאה בתקשורת עם השרת.");
    }
  });
}


}


