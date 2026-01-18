import { Component, Input } from '@angular/core';
import { UserModel } from '../models/user.model';

@Component({
  selector: 'app-usercard',
  imports: [],
  templateUrl: './usercard.html',
  styleUrl: './usercard.scss',
})
export class Usercard {

@Input () user!: UserModel;

}

