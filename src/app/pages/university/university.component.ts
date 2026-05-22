import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from 'src/app/servicios/seo.service';

@Component({
  selector: 'app-university',
  templateUrl: './university.component.html',
  styleUrls: ['./university.component.scss']
})
export class UniversityComponent implements OnInit {
  private seoService = inject(SeoService);


  ngOnInit(): void {
    this.seoService.updateMetaTags(
      'University - Fondo Interactivo de Negocios',
      'Descubre nuestra oferta académica, cursos y programas de formación para potenciar tu desarrollo profesional.',
      'assets/images/university-preview.png' // Recomiendo crear una imagen de vista previa para la página de University
    );
  }

}
