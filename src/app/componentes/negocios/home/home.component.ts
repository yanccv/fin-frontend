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
    this.seoService.updateMetaTags(
      'Fondo Interactivo de Negocios - Inicio',
      'Conecta con expertos, accede a formación y encuentra oportunidades de negocio en nuestra plataforma principal.',
      'assets/images/home-preview.png' // Recomiendo crear una imagen de vista previa para la página de inicio
    );
  }

}
