import { Component, inject } from '@angular/core';
import { LROMS } from './LROMS';

@Component({
  imports: [],
  selector: 'div[app-L-R-Modal]',
  templateUrl: './left-right-modal.html',
})
export class LeftRightModal {
   lroms = inject(LROMS)

}
