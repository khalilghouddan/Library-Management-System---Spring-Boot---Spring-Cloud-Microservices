import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClientService } from '../../services/client';
import { Client } from '../../models/client';

@Component({
  selector: 'app-client-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './client-add.html',
  styleUrl: './client-add.css'
})
export class ClientAddComponent {
  client: Client = {
    id: 0,
    nom: '',
    prenom: '',
    email: '',
    telephone: ''
  };

  constructor(private clientService: ClientService, private router: Router) { }

  saveClient() {
    this.clientService.saveClient(this.client).subscribe(() => {
      this.router.navigate(['/clients']);
    });
  }
}
