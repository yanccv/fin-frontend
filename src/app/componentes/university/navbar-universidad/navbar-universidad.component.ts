import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-navbar-universidad',
  templateUrl: './navbar-universidad.component.html',
  styleUrls: ['./navbar-universidad.component.scss']
})
export class NavbarUniversidadComponent implements OnInit {
  public classfondo: string = 'rgba(44, 49, 60, 0.5)';
  public fondo: boolean = false;
  public percent: number = 0.5;

  constructor() { }

  ngOnInit(): void {
  }

  @HostListener('window:scroll', [])
  onScroll(): void {
    // console.log('execute innerHeight', window.innerHeight, 'scrollY',window.scrollY, 'bodyoffsetHeight', document.body.offsetHeight, (window.innerHeight));

    if (window.scrollY > 0) {
      let percentScroll:number = (window.scrollY / window.innerHeight);
      // console.log('percent Scroll:', percentScroll);

      if (percentScroll > 0.5) {
        this.percent = percentScroll;
      }
      if (percentScroll > 1) {
        this.percent = 1
      }
      // console.log('percent final ', this.percent);

    }
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
      this.fondo = true;
    } else {
      this.fondo = false;
    }
  }

}
