import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet, RouterLink } from '@angular/router';
import { Person} from '../Components/PersonComp/GetAll/person';
import { NavBar } from '../Components/nav-bar/nav-bar';
import { Present } from '../Components/PresentComp/getAll/present';
import { GetAll } from '../Components/Donor/get-all/get-all';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Person,NavBar,RouterModule,RouterLink,Present,GetAll],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ANGULAR');
}
