import { Component, inject, OnInit, signal } from '@angular/core';
import { Utilisateur } from '../../../models/utilisateur';
import { UserService } from '../../../services/user-service';

@Component({
  selector: 'app-gerer-users',
  imports: [],
  templateUrl: './gerer-users.html',
  styleUrl: './gerer-users.css',
})
export class GererUsers implements OnInit {

  users = signal<Utilisateur[]>([]);
  private userService = inject(UserService);

  ngOnInit(): void {
    this.loadUsers();
  }

  async loadUsers() {
    const data = await this.userService.getAll();
    this.users.set(data);
  }

  async toggle(id: number) {
    await this.userService.toggleActif(id);
    this.loadUsers();
  }

}
