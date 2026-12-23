import { Component, HostListener, inject } from '@angular/core';
import { AppHeader } from './header/header';
import { ModalOverlay } from './modal/modal-overlay';
import { ModalService } from './services/modal.service';
import { DashboardContent } from './dashboard/dashboard-content';

@Component({
  imports: [AppHeader, DashboardContent, ModalOverlay],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  readonly modalService = inject(ModalService);

  @HostListener('document:keydown.escape')
  closeOverlayOnEscape(): void {
    if (this.modalService.activeOverlay() !== null) {
      this.modalService.close();
    }
  }
}
