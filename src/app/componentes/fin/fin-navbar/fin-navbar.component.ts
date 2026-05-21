import { Component, OnInit, HostListener } from '@angular/core';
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

  public classfondo: string = 'rgba(44, 49, 60, 0.5)';
  public fondo: boolean = false;
  public percent: number = 0.5;
  public itemActive = 'home';

  constructor() { }

  ngOnInit(): void {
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
