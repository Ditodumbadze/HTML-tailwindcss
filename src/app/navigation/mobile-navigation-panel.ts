import { Component, inject } from '@angular/core';
import { ModalService } from '../services/modal.service';
import { NavigationMenu } from './navigation-menu';

@Component({
  imports: [NavigationMenu],
  selector: 'div[app-mobile-navigation-panel]',
  templateUrl: './mobile-navigation-panel.html',
})
export class MobileNavigationPanel {
  readonly modalService = inject(ModalService);
}
