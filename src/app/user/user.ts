import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Srv } from '../services/srv';
import { UserModel } from '../models/user.model';
import { Usercard } from "../usercard/usercard";

@Component({
  selector: 'app-user',
  imports: [CommonModule], // 
  templateUrl: './user.html',
  styleUrl: './user.scss',
})

export class User implements OnInit {

  usuarios!: UserModel[];

  constructor(
    private service: Srv,
    private router: Router // 
  ) {}

  ngOnInit(): void {
    this.service.listarUsuarios()
      .subscribe((result) => this.usuarios = result);
  }

  verUsuario(id: number) {
  this.router.navigate(['/users', id]);
  }
}
