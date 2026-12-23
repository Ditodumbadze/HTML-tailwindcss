import { Injectable, signal } from '@angular/core';

type CodeEditorMode = 'editing' | 'saved' | null;

@Injectable({ providedIn: 'root' })
export class CodeEditorService {
  readonly mode = signal<CodeEditorMode>(null);

  startEditing(): void {
    this.mode.set('editing');
  }

  markSaved(): void {
    this.mode.set('saved');
  }

  cancelEditing(): void {
    this.mode.set(null);
  }
}
