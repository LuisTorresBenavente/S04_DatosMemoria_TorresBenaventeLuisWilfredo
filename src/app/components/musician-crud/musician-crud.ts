import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Musician } from '../../models/musician';
import { MusicianService } from '../../services/musician.service';

@Component({
  selector: 'app-musician-crud',
  templateUrl: './musician-crud.html',
  styleUrl: './musician-crud.css',
  standalone: false
})
export class MusicianCrudComponent implements OnInit {
  musicians: Musician[] = [];
  newMusician: Musician = { nombre: '', genero: '', pais: '' };
  editingId: number | null = null;

  constructor(private musicianService: MusicianService) { }

  ngOnInit(): void {
    this.loadMusicians();
  }

  /**
   * Carga la lista de músicos desde el servicio
   */
  loadMusicians(): void {
    this.musicians = this.musicianService.getMusicians();
  }

  /**
   * Crea un nuevo músico o actualiza uno existente
   */
  createMusician(): void {
    if (this.newMusician.nombre && this.newMusician.genero && this.newMusician.pais) {
      if (this.editingId) {
        // Actualizar músico existente
        this.musicianService.updateMusician(this.editingId, this.newMusician);
        this.editingId = null;
      } else {
        // Crear nuevo músico
        this.musicianService.createMusician(this.newMusician);
      }
      this.loadMusicians();
      this.newMusician = { nombre: '', genero: '', pais: '' };
    } else {
      alert('Por favor completa todos los campos');
    }
  }

  /**
   * Inicia la edición de un músico
   */
  startEdit(musician: Musician): void {
    this.editingId = musician.id || null;
    this.newMusician = { ...musician };
  }

  /**
   * Cancela la edición
   */
  cancelEdit(): void {
    this.editingId = null;
    this.newMusician = { nombre: '', genero: '', pais: '' };
  }

  /**
   * Elimina un músico
   */
  deleteMusician(id: number | undefined): void {
    if (id && confirm('¿Estás seguro de que deseas eliminar este músico?')) {
      this.musicianService.deleteMusician(id);
      this.loadMusicians();
    }
  }
}
