import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-marques',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './marques.html'
})
export class MarquesComponent implements OnInit {
  marques: any[] = [];

  newMarque = {
    nom: '',
    description: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadMarques();
  }

  loadMarques() {
    // Mock data or API call
    this.marques = [
      { id: 1, nom: 'Samsung', description: 'Leader mondial en smartphones' },
      { id: 2, nom: 'Apple', description: 'Innovation premium' },
      { id: 3, nom: 'Xiaomi', description: 'Rapport qualité-prix excellent' }
    ];
    // this.api.getMarques().subscribe(data => this.marques = data);
  }

  addMarque() {
    if (this.newMarque.nom.trim()) {
      this.marques.push({ ...this.newMarque, id: Date.now() });
      this.newMarque = { nom: '', description: '' };
    }
  }

  edit(marque: any) {
    // Implement edit logic
    console.log('Edit marque:', marque);
  }

  delete(id: number) {
    this.marques = this.marques.filter(m => m.id !== id);
  }
}

