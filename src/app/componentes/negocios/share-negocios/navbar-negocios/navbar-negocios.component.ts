import { Component, HostListener, OnInit } from '@angular/core';
import { isBrowser } from '@utils/platform';

export interface Section {
    section: string;
    top: number;
  }
@Component({
  selector: 'app-navbar-negocios',
  templateUrl: './navbar-negocios.component.html',
  styleUrls: ['./navbar-negocios.component.scss']
})
export class NavbarNegociosComponent implements OnInit {

  public classfondo = 'rgba(44, 49, 60, 0.5)';
  public fondo = false;
  public percent = 0.5;
  public itemActive = 'home';

  constructor() { }

  ngOnInit(): void {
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
