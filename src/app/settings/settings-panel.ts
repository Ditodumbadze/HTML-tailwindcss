import { Component, inject } from '@angular/core';
import { ModalService } from '../services/modal.service';

@Component({
  selector: 'div[app-settings-panel]',
  templateUrl: './settings-panel.html',
})
export class SettingsPanel {
  readonly modalService = inject(ModalService);
}
