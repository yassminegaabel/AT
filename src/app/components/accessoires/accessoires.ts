import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

export interface Accessoire {
  id: number;
  nom: string;
  prix: number;
  type: string;
  stock: number;
}

@Component({
  selector: 'app-accessoires',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './accessoires.html',
  styleUrls: ['./accessoires.scss']
})
export class AccessoiresComponent implements OnInit {

  accessoires = signal<Accessoire[]>([]);
  searchTerm = signal('');
  loading = signal(false);
  submitting = false;

  form: Partial<Accessoire> = {
    nom: '',
    prix: 0,
    type: '',
    stock: 0
  };

  editMode = false;

  filteredAccessoires = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return this.accessoires();
    
    return this.accessoires().filter(a =>
      a.nom?.toLowerCase().includes(term) || 
      a.type?.toLowerCase().includes(term)
    );
  });

  totalItems = computed(() => this.accessoires().length);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.api.getAccessoires().subscribe({
      next: (data) => {
        this.accessoires.set((data as Accessoire[]) || []);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      }
    });
  }

submit(): void {
  if (!this.form.nom || !this.form.type) {
    alert("Le nom et le type sont obligatoires");
    return;
  }

  this.submitting = true;

  const payload: Accessoire = {
    id: this.form.id || 0,
    nom: this.form.nom!,
    prix: this.form.prix || 0,
    type: this.form.type!,
    stock: this.form.stock || 0
  };

  const request = this.editMode && this.form.id
    ? this.api.updateAccessoire(this.form.id, payload)
    : this.api.addAccessoire(payload);

  request.subscribe({
    next: (res: any) => {

      if (this.editMode) {
        const updated = this.accessoires().map(a =>
          a.id === this.form.id ? payload : a
        );
        this.accessoires.set(updated);

      } else {
        this.accessoires.set([...this.accessoires(), res || payload]);
      }

      this.reset();
    },
    error: (err) => {
      console.error(err);
      alert("Erreur serveur");
    },
    complete: () => this.submitting = false
  });
  
}

  edit(a: Accessoire): void {
    this.form = { ...a };
    this.editMode = true;
  }

  delete(id: number): void {
  if (confirm('Confirmer la suppression ?')) {
    this.api.deleteAccessoire(id).subscribe(() => {
      this.accessoires.set(this.accessoires().filter(a => a.id !== id));
    });
  }
}

  reset(): void {
    this.form = { nom: '', prix: 0, type: '', stock: 0 };
    this.editMode = false;
    this.submitting = false;
  }


  getStockClass(stock: number): string {
    if (stock > 10) return 'success';
    if (stock > 3) return 'warning';
    return 'danger';
  }

  getStatusClass(stock: number): string {
    if (stock > 20) return 'excellent';
    if (stock > 5) return 'good';
    return 'low';
  }

  getStatusLabel(stock: number): string {
    if (stock > 20) return 'Excellent';
    if (stock > 5) return 'Bon';
    return 'Critique';
  }
}