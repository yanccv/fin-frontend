import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from 'src/app/servicios/seo.service';

@Component({
  selector: 'app-home-negocios',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private seoService = inject(SeoService);


  ngOnInit(): void {
    this.seoService.updateMetaTags({
      title: 'Fondo Interactivo de Negocios - Inicio',
      description: 'Conecta con expertos, accede a formación y encuentra oportunidades de negocio en nuestra plataforma principal.',
      image: 'assets/images/home-preview.png',
      type: 'website',
      slug: 'negocios'
    });
  }

}
