import { Component, OnInit, HostListener } from '@angular/core';
import { isBrowser } from '@utils/platform';

export interface Section {
  section: string;
  top: number;
}
@Component({
  selector: 'app-navbar',
  templateUrl: './fin-navbar.component.html',
  styleUrls: ['./fin-navbar.component.scss']
})


export class FinNavbarComponent implements OnInit {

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
