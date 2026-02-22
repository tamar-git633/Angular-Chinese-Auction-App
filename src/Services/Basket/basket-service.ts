import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class BasketService {

  constructor(private readonly http: HttpClient) { }

  private apiUrl = environment.apiUrl + '/Basket';

  addToBasket(personId: number, presentId: number) {
    const url = `${this.apiUrl}/addToBasket?personId=${personId}&presentId=${presentId}`;
    return this.http.post(url, {});
  }

  removeFromBasket(personId: number, presentId: number) {
    const url = `${this.apiUrl}/removeFromBasket?personId=${personId}&presentId=${presentId}`;
    return this.http.delete(url, {});
  }
  getMyBasket(personId: number) {
    const url = `${this.apiUrl}/?personId=${personId}`;
    return this.http.get(url);
  }
  clearItemCompletely(personId: number, presentId: number) {
    const url = `${this.apiUrl}/clearItemCompletely?personId=${personId}&presentId=${presentId}`;
    return this.http.delete(url, {});
  }
  getBasketId(personId: number) {
    const url = `${this.apiUrl}/basketId?personId=${personId}`;
    return this.http.get<number>(url);
  }
}