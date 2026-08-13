import { Component, HostListener, OnInit } from '@angular/core';
import { isBrowser } from '@utils/platform';

@Component({
  selector: 'app-navbar-universidad',
  templateUrl: './navbar-universidad.component.html',
  styleUrls: ['./navbar-universidad.component.scss']
})
export class NavbarUniversidadComponent implements OnInit {
  public classfondo = 'rgba(44, 49, 60, 0.5)';
  public fondo = false;
  public percent = 0.5;

  constructor() { }

  ngOnInit(): void {
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    if (!isBrowser()) return;

    if (window.scrollY > 0) {
      const percentScroll:number = (window.scrollY / window.innerHeight);

      if (percentScroll > 0.5) {
        this.percent = percentScroll;
      }
      if (percentScroll > 1) {
        this.percent = 1
      }
    }
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
      this.fondo = true;
    } else {
      this.fondo = false;
    }
  }

}
