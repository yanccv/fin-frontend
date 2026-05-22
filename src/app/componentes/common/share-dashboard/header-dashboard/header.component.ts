import { Component, OnInit, output } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  toggleSideBarHeader = output<void>();
  constructor() { }

  ngOnInit(): void {


  }
  toggleSideBar() {
    this.toggleSideBarHeader.emit();
  }
}
