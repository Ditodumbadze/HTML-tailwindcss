import { Component } from '@angular/core';
import { HeaderActions } from './header-actions';
import { Logo } from './logo/logo';
import { SearchField } from './search/search-field';

@Component({
  imports: [HeaderActions, Logo, SearchField],
  selector: 'header[app-header]',
  templateUrl: './header.html',
})
export class AppHeader {}
