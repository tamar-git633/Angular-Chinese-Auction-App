import { Routes } from '@angular/router';
import { Person } from '../Components/PersonComp/GetAll/person';
import { Register } from '../Components/register/register';
import { Present } from '../Components/PresentComp/getAll/present';
import { AddPresent } from '../Components/PresentComp/add-present/add-present';
import { GetAll } from '../Components/Donor/get-all/get-all';
import { UpdatePresent } from '../Components/PresentComp/update-present/update-present';
import { Login } from '../Components/login/login';
import { AddDonor } from '../Components/Donor/add-donor/add-donor';
import { UpdateDonor } from '../Components/Donor/update-donor/update-donor';
import { ViewPresents } from '../Components/Donor/view-presents/view-presents';
import { Basket } from '../Components/Basket/basket';
import { Purchase } from '../Components/purchase/purchase';
import { Buyers } from '../Components/buyers/buyers';
import { AdminLottery } from '../Components/admin-lottery/admin-lottery';

export const routes: Routes = [
    { path: 'api/person/getall', component: Person },
    { path: 'api/person/register', component: Register },
    { path: 'api/person/login', component: Login },

    { path: 'api/present/getAll', component: Present },
    { path: 'api/present/add', component: AddPresent },
    { path: 'api/present/updatePresent/:id', component: UpdatePresent },

    { path: 'api/donor/getAll', component: GetAll },
    { path: 'api/donor/add', component: AddDonor },
    { path: 'api/donor/update/:id', component: UpdateDonor },
    { path: 'api/donor/presents/:id', component: ViewPresents },
    {path:  'api/basket', component: Basket},
    {path : 'api/purchase/:id', component: Purchase},
    {path : 'api/buyers', component: Buyers},
    { path: 'admin-lottery', component: AdminLottery },
];
