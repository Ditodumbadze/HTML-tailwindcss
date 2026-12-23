import { Component, computed, inject, signal } from '@angular/core';
import { Nav } from './nav/nav';
import { Header } from './header/header';
import { LeftRightModal } from './mobail/left-right-modal/left-right-modal';
import { LROMS } from './mobail/left-right-modal/LROMS';


@Component({
  imports: [ Header, Nav, LeftRightModal],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('HTML-tailwindcss');
   lroms = inject(LROMS)
}
