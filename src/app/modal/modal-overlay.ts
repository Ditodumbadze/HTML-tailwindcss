import { Component, inject } from '@angular/core';
import { ModalService } from '../services/modal.service';
import { SettingsPanel } from '../settings/settings-panel';
import { MobileNavigationPanel } from '../navigation/mobile-navigation-panel';
import { MessagesPanel } from '../message/messages-panel';
import { NotificationsPanel } from '../notification/notifications-panel';
import { ProfilePanel } from '../user/profile-panel';
@Component({
  imports: [MobileNavigationPanel, SettingsPanel, MessagesPanel, NotificationsPanel, ProfilePanel],
  selector: 'div[app-modal-overlay]',
  templateUrl: './modal-overlay.html',
})
export class ModalOverlay {
  readonly modalService = inject(ModalService);
}
