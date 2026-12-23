import { Component, inject } from '@angular/core';
import { LROMS } from '../mobail/left-right-modal/LROMS';

@Component({
  imports: [],
  selector: 'div[app-settings]',
  templateUrl: './settings.html',
})
export class Settings {
     lroms = inject(LROMS)

}
