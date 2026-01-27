import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Srv } from '../services/srv';
import { UserModel } from '../models/user.model';

@Component({
  selector: 'app-user-visu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-visu.html',
  styleUrl: './user-visu.scss',
})
export class UserVisu implements OnInit {

  usuario!: UserModel;

  constructor(
    private route: ActivatedRoute,
    private service: Srv
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.buscarUsuarioPorId(id)
      .subscribe(result => {
        this.usuario = result;
      });
  }
}
