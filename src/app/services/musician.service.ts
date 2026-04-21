import { Injectable } from '@angular/core';
import { Musician } from '../models/musician';

@Injectable({
  providedIn: 'root'
})
export class MusicianService {
  private musicians: Musician[] = [];
  private nextId = 1;

  constructor() { }

  /**
   * Obtiene todos los músicos
   */
  getMusicians(): Musician[] {
    return [...this.musicians];
  }

  /**
   * Obtiene un músico por ID
   */
  getMusicianById(id: number): Musician | undefined {
    return this.musicians.find(m => m.id === id);
  }

  /**
   * Crea un nuevo músico
   */
  createMusician(musician: Musician): Musician {
    const newMusician: Musician = {
      ...musician,
      id: this.nextId++
    };
    this.musicians.push(newMusician);
    return newMusician;
  }

  /**
   * Actualiza un músico existente
   */
  updateMusician(id: number, musician: Musician): boolean {
    const index = this.musicians.findIndex(m => m.id === id);
    if (index !== -1) {
      this.musicians[index] = { ...musician, id };
      return true;
    }
    return false;
  }

  /**
   * Elimina un músico
   */
  deleteMusician(id: number): boolean {
    const index = this.musicians.findIndex(m => m.id === id);
    if (index !== -1) {
      this.musicians.splice(index, 1);
      return true;
    }
    return false;
  }
}
