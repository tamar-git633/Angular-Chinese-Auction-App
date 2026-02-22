import { Component } from '@angular/core';
import { RouterModule, RouterOutlet, RouterLink, Router } from '@angular/router';
import { PersonService } from '../../Services/Person/person-service';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterModule,RouterLink],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
})
export class NavBar {

  constructor(public personService: PersonService, private router: Router) { }

logout(): void {
  const isConfirmed = confirm("האם אתה בטוח שברצונך להתנתק?");
  if (isConfirmed) {
    this.personService.logout();
    this.router.navigate(['/api/person/login']);
  }
}

}
