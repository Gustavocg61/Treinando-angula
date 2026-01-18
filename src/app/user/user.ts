import { Component, OnInit } from '@angular/core';
import { Srv } from '../services/srv';
import { UserModel } from '../models/user.model';
import { Usercard } from "../usercard/usercard";

@Component({
  selector: 'app-user',
  imports: [Usercard],
  templateUrl: './user.html',
  styleUrl: './user.scss',
})
export class User implements OnInit {
  usuarios!: UserModel[];
  constructor(private service: Srv) {}
  ngOnInit(): void {
    this.service.listarUsuarios()
    .subscribe((result) => this.usuarios = result);
  }
}
