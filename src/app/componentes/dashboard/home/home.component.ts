import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from 'src/app/servicios/seo.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private seoService = inject(SeoService);


  ngOnInit(): void {
    this.seoService.updateMetaTags({
      title: 'Dashboard - Fondo Interactivo de Negocios',
      description: 'Accede a tu panel de control personal en el Fondo Interactivo de Negocios. Gestiona tu perfil, cursos, asesorías y oportunidades.',
      image: 'assets/images/dashboard-preview.png',
      type: 'website',
      slug: 'dashboard'
    });
  }

  hola(item:unknown) {
    console.log(item);

  }

}
