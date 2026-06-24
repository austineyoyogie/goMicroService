import { Component } from '@angular/core';
import {PageHeader} from '../page-header/page-header';
import {PageFooter} from '../page-footer/page-footer';

@Component({
  selector: 'root',
  imports: [PageHeader, PageFooter],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
