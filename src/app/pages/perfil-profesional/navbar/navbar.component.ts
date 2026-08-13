import { Component, HostListener, OnInit } from '@angular/core';
import { isBrowser } from '@utils/platform';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  public bUrl = '';
  public pathName = '';
  public itemActive = 'info';
  constructor() {
    if (isBrowser()) {
      this.bUrl = location.origin + '/#team';
      this.pathName = location.pathname;
    }
  }

  ngOnInit(): void {
    if (isBrowser()) {
      console.log('Url Location:', location.origin, 'Full',  location);
    }
  }

  goTo(section: string) {
    this.itemActive = section;
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    if (!isBrowser()) return;
    document.querySelectorAll<HTMLElement>('section[id]').forEach((item) => {
      if (item.offsetTop <= (window.scrollY + 300) ) {
        this.goTo(item.id);
      }
    })
  }

}
