import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { ClientService } from '../../services/client';
import { Client } from '../../models/client';

@Component({
  selector: 'app-client-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './client-add.html',
  styleUrl: './client-add.css'
})
export class ClientAddComponent implements OnInit {
  client: Client = {
    id: 0,
    nom: '',
    prenom: '',
    email: '',
    telephone: ''
  };
  isEditMode = false;

  constructor(
    private clientService: ClientService,
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.clientService.getClient(id).subscribe(data => {
        this.client = data;
        this.cd.detectChanges();
      });
    }
  }

  saveClient() {
    if (this.isEditMode) {
      this.clientService.updateClient(this.client.id, this.client).subscribe(() => {
        this.router.navigate(['/clients']);
      });
    } else {
      this.clientService.saveClient(this.client).subscribe(() => {
        this.router.navigate(['/clients']);
      });
    }
  }
}
