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
    this.seoService.updateMetaTags(
      'Dashboard - Fondo Interactivo de Negocios',
      'Accede a tu panel de control personal en el Fondo Interactivo de Negocios. Gestiona tu perfil, cursos, asesorías y oportunidades.',
      'assets/images/dashboard-preview.png' // Recomiendo crear una imagen de vista previa para el dashboard
    );
  }

  hola(item:unknown) {
    console.log(item);

  }

}
