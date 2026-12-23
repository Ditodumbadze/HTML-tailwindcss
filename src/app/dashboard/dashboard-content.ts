import { Component, inject } from '@angular/core';
import { CodeEditorPanel } from '../code-editor/code-editor-panel';
import { NavigationMenu } from '../navigation/navigation-menu';
import { CodeEditorService } from '../services/code-editor.service';

@Component({
  imports: [NavigationMenu, CodeEditorPanel],
  selector: 'section[app-dashboard-content]',
  templateUrl: './dashboard-content.html',
})
export class DashboardContent {
  readonly codeEditorService = inject(CodeEditorService);
}
