import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  public bUrl = location.origin + '/#team';
  public pathName = location.pathname;
  public itemActive = 'info';
  constructor() { }

  ngOnInit(): void {
    console.log('Url Location:', location.origin, 'Full',  location);
    // this.goTo('info');

  }

  goTo(section: string) {
    this.itemActive = section;
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    document.querySelectorAll('section[id]').forEach((item:any) => {
      if (item.offsetTop <= (window.scrollY + 300) ) {
        this.goTo(item.id);
      }
    })
  }

}
