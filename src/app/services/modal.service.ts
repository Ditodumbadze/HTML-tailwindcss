import { Injectable, signal } from '@angular/core';

export type ActiveOverlay =
  'navigation' | 'settings' | 'messages' | 'notifications' | 'profile' | null;

@Injectable({ providedIn: 'root' })
export class ModalService {
  readonly activeOverlay = signal<ActiveOverlay>(null);

  openNavigation(): void {
    this.activeOverlay.set('navigation');
  }

  openSettings(): void {
    this.activeOverlay.set('settings');
  }

  openNotifications(): void {
    this.activeOverlay.set('notifications');
  }

  openMessages(): void {
    this.activeOverlay.set('messages');
  }

  openProfile(): void {
    this.activeOverlay.set('profile');
  }

  close(): void {
    this.activeOverlay.set(null);
  }
}
