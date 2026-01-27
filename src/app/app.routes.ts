
import { Routes } from '@angular/router';
import { User } from './user/user';
import { email } from '@angular/forms/signals';
import { UserVisu } from './user-visu/user-visu';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },

  { path: 'users', component: User },
  { path: 'users/:id', component: UserVisu }, //

  { path: '**', redirectTo: 'users' } // 
];

