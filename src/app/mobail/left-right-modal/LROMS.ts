import { Injectable, signal } from "@angular/core";

type ActiveModal = 'left' | 'right' | null;

@Injectable({ providedIn: 'root' })



export class LROMS {
  public activeModal = signal<ActiveModal>(null)



  openLeft(): void {
    this.activeModal.set('left');
  }

  openRight(): void {
    this.activeModal.set('right')
  }
  
  close(): void {
    this.activeModal.set(null);
  }
}