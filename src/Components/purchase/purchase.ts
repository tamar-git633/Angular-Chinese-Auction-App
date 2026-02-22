import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PurchaseService } from '../../Services/Purchase/purchase-service';
import { PurchaseModel } from '../../Models/PurchaseModel';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-purchase',
  standalone: true, // מומלץ בגרסאות חדשות של Angular
  imports: [CommonModule],
  templateUrl: './purchase.html',
  styleUrl: './purchase.scss',
})
export class Purchase implements OnInit {

  purchasesList: PurchaseModel[] = [];

  constructor(private purchaseService: PurchaseService, private route: ActivatedRoute, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    const idFromUrl = this.route.snapshot.paramMap.get('id');

    if (idFromUrl) {
      this.getPurchasesOfPresent(Number(idFromUrl));
    } else {
      console.error("לא נמצא ID בכתובת");
    }
  }

  getPurchasesOfPresent(presentId: number) {
    this.purchaseService.GetPurchasesOfPresent(presentId).subscribe({
      next: (response: PurchaseModel[]) => {
        this.purchasesList = [...response];
        this.cdr.detectChanges();
      }
    });
  }
  goBack() {
    window.history.back();
  }
}