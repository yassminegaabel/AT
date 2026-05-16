import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

export interface Category {
  id?: number;
  nom: string;
  description: string;
}

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categories.html',
  styleUrls: ['./categories.scss']
})
export class CategoriesComponent implements OnInit {

  // Signals
  categories = signal<Category[]>([]);
  loading = signal(false);
  submitting = false;

  // Formulaire unique (Ajout + Édition)
  form: Partial<Category> = {
    nom: '',
    description: ''
  };

  editMode = false;
  editingId: number | null = null;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading.set(true);
    // Décommente quand ton API est prête :
    // this.api.getCategories().subscribe...

    // Données mock pour le moment
    const mockData: Category[] = [
      { id: 1, nom: 'Smartphones', description: 'Tous les téléphones intelligents et mobiles' },
      { id: 2, nom: 'Tablettes', description: 'Tablettes, iPads et phablettes' },
      { id: 3, nom: 'Accessoires', description: 'Coques, chargeurs, écouteurs...' },
      { id: 4, nom: 'Montres Connectées', description: 'Smartwatches et wearables' }
    ];

    this.categories.set(mockData);
    this.loading.set(false);
  }

  submit(): void {
    if (!this.form.nom?.trim()) {
      alert("Le nom de la catégorie est obligatoire");
      return;
    }

    this.submitting = true;
    const payload = { ...this.form } as Category;

    if (this.editMode && this.editingId) {
      // Mise à jour
      this.categories.update(cats =>
        cats.map(c => c.id === this.editingId ? { ...payload, id: this.editingId } : c)
      );
    } else {
      // Ajout
      const newCat: Category = {
        ...payload,
        id: Date.now()
      };
      this.categories.update(cats => [...cats, newCat]);
    }

    this.resetForm();
    this.submitting = false;
  }

  edit(category: Category): void {
    this.form = { ...category };
    this.editMode = true;
    this.editingId = category.id || null;
    
    // Scroll vers le formulaire
    setTimeout(() => {
      document.querySelector('.category-form-card')?.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }, 100);
  }

  delete(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette catégorie ?')) {
      this.categories.update(cats => cats.filter(c => c.id !== id));
    }
  }

  resetForm(): void {
    this.form = { nom: '', description: '' };
    this.editMode = false;
    this.editingId = null;
  }
}