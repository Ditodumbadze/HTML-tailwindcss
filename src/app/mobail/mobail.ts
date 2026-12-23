import { Component, inject } from '@angular/core';
import { LROMS } from './left-right-modal/LROMS';

@Component({
  imports: [],
selector: 'div[app-mobail]',
  templateUrl: './mobail.html',
})
export class Mobail {
   lroms = inject(LROMS)
}
