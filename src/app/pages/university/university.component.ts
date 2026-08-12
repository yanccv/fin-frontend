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
    this.seoService.updateMetaTags({
      title: 'University - Fondo Interactivo de Negocios',
      description: 'Descubre nuestra oferta académica, cursos y programas de formación para potenciar tu desarrollo profesional.',
      image: 'assets/images/university-preview.png',
      type: 'website',
      slug: 'university'
    });
  }

}
