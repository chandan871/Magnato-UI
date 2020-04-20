import { Component, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'home-dashboard-admin',
  templateUrl: './dashboard-admin.component.html',
  styleUrls: ['./dashboard-admin.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class DashboardAdminComponent implements OnInit {
  infoCards = [
    {name: 'Normal Info Card', value: '0000'},
    {name: 'Success Info Card', value: '0000'},
    {name: 'Warning Info Card', value: '0000'}
  ];
  contentCards = [
    {name: 'Card Name'},
    {name: 'Card Name'},
    {name: 'Card Name'},
    {name: 'Card Name'},
    {name: 'Card Name'}
  ];

  inDropdown = [];
  constructor() { }

  ngOnInit(): void {
  }

}
