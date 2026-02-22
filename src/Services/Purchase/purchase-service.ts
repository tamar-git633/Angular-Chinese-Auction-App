import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { PurchaseModel } from '../../Models/PurchaseModel';
import { PersonModel } from '../../Models/PersonModel';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PurchaseService {
  private apiUrl = `${environment.apiUrl}/Purchase`;
   private apiUrl2 = `${environment.apiUrl}/Lottery`;
  constructor(private http: HttpClient) { }

  addPurchase(personId: number, presentId: number) {
    const purchase = { personId, presentId }; 
    return this.http.post<PurchaseModel[]>(`${this.apiUrl}/addPurchase/${personId}/${presentId}`, purchase);
  }
  GetPurchasesOfPresent(presentId: number) {
    return this.http.get<PurchaseModel[]>(`${this.apiUrl}/purchases/${presentId}`);
  }
  GetAllPurchasers(){
    return this.http.get<PersonModel[]>(`${this.apiUrl}/all-purchasers`)
  }
makeLottery(presentId: number): Observable<any> {
    return this.http.post(`${this.apiUrl2}/MakeLottery?presentId=${presentId}`, {});
  }

  getLotteryReport(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/GetReport`);
  }
}
