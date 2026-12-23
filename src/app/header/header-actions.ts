import { Component, inject, input } from '@angular/core';
import { CodeEditorService } from '../services/code-editor.service';
import { ModalService } from '../services/modal.service';

type HeaderActionsGroup = 'mobile-menu' | 'toolbar';

@Component({
  selector: 'div[app-header-actions]',
  templateUrl: './header-actions.html',
})
export class HeaderActions {
  readonly group = input<HeaderActionsGroup>('toolbar');
  readonly codeEditorService = inject(CodeEditorService);
  readonly modalService = inject(ModalService);
}
