import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { PersonModel } from '../../Models/PersonModel';
import { environment } from '../../environments/environment';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  public isLoggedInStatus = false;
  private apiUrl = `${environment.apiUrl}/Person`;
  private authUrl = `${environment.apiUrl}/Auth`;

  constructor(private http: HttpClient) { }

  getPeople(): Observable<PersonModel[]> {
    return this.http.get<PersonModel[]>(this.apiUrl);
  }
  register(person: PersonModel): Observable<any> {
    return this.http.post(this.apiUrl, person)
  }
  login(userName: string, password: string): Observable<PersonModel> {
    return this.http.post<PersonModel>(`${this.authUrl}/login`, { userName, password }).pipe(
      tap((res: any) => {
        if (res?.token) {
          this.isLoggedInStatus = true;
          localStorage.setItem('token', res.token);
        }
      })
    );
  }
  isLoggedIn(): boolean {
    this.isLoggedInStatus = !!localStorage.getItem('token');
    return this.isLoggedInStatus;
  }

  logout(): void {
    this.isLoggedInStatus = false;
    localStorage.removeItem('token');
  }
  getUserRole(): string | null {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
      const decodedToken: any = jwtDecode(token);
      console.log('Decoded Token Payload:', decodedToken);
      return decodedToken.role ||
        decodedToken['role'] ||
        decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ||
        null;
    } catch (e) {
      console.error('Error decoding token:', e);
      return null;
    }
  }
  isAdmin(): boolean {
    return this.getUserRole() == 'Admin';
  }
  getPersonId(): number | null {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      const decodedToken: any = jwtDecode(token);
      return decodedToken.userId || decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] || null;
    } catch (e) {
      return null;
    }
  }
  getPersonName(): string | null {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      const decodedToken: any = jwtDecode(token);
      return decodedToken.unique_name || decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || null;
    } catch (e) {
      return null;
    }
  }
}