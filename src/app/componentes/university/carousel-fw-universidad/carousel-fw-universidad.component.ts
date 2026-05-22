import { Component, OnInit } from '@angular/core';
import { InfoCarrousel } from 'src/app/interfaces/info-carrousel';

@Component({
  selector: 'app-carousel-fw-universidad',
  templateUrl: './carousel-fw-universidad.component.html',
  styleUrls: ['./carousel-fw-universidad.component.scss']
})
export class CarouselFwUniversidadComponent implements OnInit {

  public listImages: InfoCarrousel[] = [
    {
      id:1,
      src: '/assets/images/carousel/1.jpg',
      title: 'image 1',
      subtitle: "",
      content:""
    },
    {
      id:2,
      src: '/assets/images/carousel/2.jpg',
      title: 'image 2',
      subtitle: "",
      content:""
    },
    {
      id:3,
      src: '/assets/images/carousel/3.jpg',
      title: 'image 3',
      subtitle: "",
      content:""
    },
    {
      id:4,
      src: '/assets/images/carousel/4.jpg',
      title: 'image 4',
      subtitle: "",
      content:""
    }
  ];

  constructor() {

  }

  ngOnInit(): void {
  }

  go (_path:string) {

  }

}
