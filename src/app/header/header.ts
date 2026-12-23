import { Component } from '@angular/core';
import { Settings } from '../settings/settings';
import { User } from '../user/user';
import { Mobail } from '../mobail/mobail';
import { Logo } from './logo/logo';
import { Search } from './search/search';

@Component({
  imports: [Mobail, Logo, Search, User, Settings],
  selector: 'header[app-header]',
  templateUrl: './header.html',
})
export class Header {}
