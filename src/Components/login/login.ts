import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PersonService } from '../../Services/Person/person-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
username: string = '';
password: string = '';
errorMessage: string = '';
successMessage: string = '';
isLoading: boolean = false;

constructor(private personService: PersonService, private  router: Router) { }

login(): void {
  console.log('Sending login for:', this.username); 
  if (!this.username || !this.password) return;

  this.isLoading = true;
this.personService.login(this.username, this.password).subscribe({
  next: (res: any) => {
    if (res && res.token) {
      localStorage.setItem('token', res.token);
      
      this.router.navigate(['/']); // ניווט לדף הבית
    }
  }
});
}
navigateToRegister(): void {
  this.router.navigate(['/api/person/register']); 
}
}