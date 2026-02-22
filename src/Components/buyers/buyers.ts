import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { PurchaseService } from '../../Services/Purchase/purchase-service';
import { PersonModel } from '../../Models/PersonModel';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observable, shareReplay } from 'rxjs';

@Component({
  selector: 'app-buyers',
  standalone: true, 
  imports: [CommonModule, FormsModule],
  templateUrl: './buyers.html',
  styleUrl: './buyers.scss',
  changeDetection: ChangeDetectionStrategy.OnPush 
})
export class Buyers implements OnInit {
  buyers: Observable<PersonModel[]> | undefined;

  constructor(private purchaseService: PurchaseService) {}

  ngOnInit(): void {
    this.buyers = this.purchaseService.GetAllPurchasers().pipe(
      shareReplay(1) 
    );
  }
}