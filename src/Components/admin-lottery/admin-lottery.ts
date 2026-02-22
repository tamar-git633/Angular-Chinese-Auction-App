import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { PurchaseService } from '../../Services/Purchase/purchase-service';
import { PresentService } from '../../Services/Present/present-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-lottery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-lottery.html',
  styleUrl: './admin-lottery.scss',
})
export class AdminLottery implements OnInit {
  presents: any[] = [];
  totalRevenue: number = 0;
  failedLotteries: number[] = [];

  constructor(
    private lotteryService: PurchaseService,
    private presentService: PresentService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadPresents();
  }

  loadPresents() {
    this.presentService.getPresents().subscribe({
      next: (data) => {
        this.presents = data.map((p: any) => ({
          ...p,
          winnerId: p.winnerId || p.WinnerId || 0,
          winnerName: p.winnerName || p.WinnerName || '',
          purchacesAmount: p.purchacesAmount || p.PurchacesAmount || 0
        }));

        this.calculateTotalRevenue();
        this.cdr.detectChanges();
      },
      error: (err) => console.error("טעינת המתנות נכשלה", err)
    });
  }

  runLottery(id: number) {
    const present = this.presents.find(p => p.id === id);

    if (!present || present.winnerId > 0 || present.winnerName || this.failedLotteries.includes(id)) {
      return;
    }

    this.lotteryService.makeLottery(id).subscribe({
      next: (response: any) => {
        if (response) {
          present.winnerId = response.id;
          present.winnerName = `${response.firstName} ${response.lastName}`;
          this.failedLotteries = this.failedLotteries.filter(itemId => itemId !== id);
          this.presents = [...this.presents];
          this.cdr.detectChanges();
          
          alert(`הגרלה בוצעה בהצלחה! הזוכה במתנה "${present.name}": ${present.winnerName}`);
        } else {
          alert("ההגרלה הסתיימה ללא זוכה. ייתכן ואין רוכשים למתנה זו.");
        }
      },
      error: (err) => {
        console.error("שגיאה בביצוע ההגרלה", err);
        if (err.status === 500) {
          this.failedLotteries.push(id);
          alert("שגיאת שרת: ייתכן והגרלה זו כבר בוצעה במסד הנתונים.");
        } else {
          alert("לא ניתן לבצע הגרלה כרגע. אנא נסה שנית מאוחר יותר.");
        }
        this.cdr.detectChanges();
      }
    });
  }

  calculateTotalRevenue() {
    this.totalRevenue = this.presents.reduce((sum, p) => {
      const amount = p.purchacesAmount || 0;
      const price = p.price || 0;
      return sum + (price * amount);
    }, 0);
  }
}