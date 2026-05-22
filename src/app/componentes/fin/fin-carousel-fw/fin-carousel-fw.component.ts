import { AfterViewInit, Component, ElementRef, OnInit, Renderer2, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { InfoCarrousel } from 'src/app/interfaces/info-carrousel';

@Component({
  selector: 'app-carousel-fw',
  templateUrl: './fin-carousel-fw.component.html',
  styleUrls: ['./fin-carousel-fw.component.scss']
})
export class FinCarouselFwComponent implements OnInit, AfterViewInit {
  sanitizer = inject(DomSanitizer);
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);
  private route = inject(Router);

  public listImages: InfoCarrousel[] = [
    {
      id:1,
      src: '/assets/images/carousel/1.jpg',
      title: 'Aportamos <span style="font-weight: bold; color: #ff0103;">Soluciones Inteligentes</span>',
      subtitle: "Somos Asesoría y Asistencia Técnica Empresarial",
      content: `
          <p style="color:white; text-align: 'center';">
              Expertos con amplia experiencia te brindan
              asesoría y asistencia personalizada para
              impulsar el crecimiento de tu empresa. ¡Confía
              en nosotros y lleva tu empresa al siguiente
              nivel!
          </p>
          <br>
          <a
              id="universidad"
              class="btn btn-primary link-btn btn-fin"

              >Universidad para Emprendedores</a
          >
          <a
              id="negocios"
              class="btn btn-primary link-btn btn-fin"
              >Negocios
              <span style="font-style: italic;">Plus</span></a
          >`
    },
    {
      id:2,
      src: '/assets/images/carousel/2.jpg',
      title: 'Planes <span style="font-weight: bold; color: #ff0103;">Creativos</span> y <span style="font-weight: bold; color: #ff0103;">Adaptados</span> a sus requerimientos ',
      subtitle: "Somos Formación y Educación",
      content: `
        <p style="color:white; text-align: 'center';">
          Planes de formación innovadores y personalizados para tu empresa, con
          las mejores herramientas y respaldo universitario. Elige entre opciones
          presenciales, clases invertidas y en línea. ¡Mejora el rendimiento
           y crecimiento de tu negocio con nosotros!
        </p>
        <br>
          <a
              id="universidad"
              class="btn btn-primary link-btn btn-fin"
              >Universidad para Emprendedores</a
          >
          <a
              (click)="go('university')"
              class="btn btn-primary link-btn btn-fin"
              >Negocios
              <span style="font-style: italic;">Plus</span></a
          >
      `
    },
    {
      id:3,
      src: '/assets/images/carousel/3.jpg',
      title: 'Brindamos el mejor escenario para sus <span style="font-weight: bold; color: #ff0103;">Negocios</span>',
      subtitle: "Somos negocios",
            content: `
        <p style="color:white; text-align: 'center';">
          Un espacio diseñado para que tu negocio se desarrolle con éxito. Nuestras
          herramientas flexibles te permiten interactuar con clientes y proveedores
          de forma eficiente. ¡Contáctanos y haz crecer tu negocio!
        </p>
        <br>
          <a
              id="universidad"
              class="btn btn-primary link-btn btn-fin"

              >Universidad para Emprendedores</a
          >
          <a
              (click)="go('university')"
              class="btn btn-primary link-btn btn-fin"
              >Negocios
              <span style="font-style: italic;">Plus</span></a
          >
      `
    },
    {
      id:4,
      src: '/assets/images/carousel/4.jpg',
      title: 'Especialistas en <span style="font-weight: bold; color: #ff0103;">Desarrollo de negocios y Startups',
      subtitle: "Toma el control de tu idea y conviértela en negocio ",
      content: `
        <p style="color:white; text-align: 'center';">
          Le brindamos todas las herramientas necesarias para hacerlo viable a futuro,
          desde el plan de negocios hasta la última línea de código.
          ¡Haz realidad tu proyecto con nosotros!
        </p>
        <br>
        <a
            id="universidad"
            class="btn btn-primary link-btn btn-fin"

            >Universidad para Emprendedores</a
        >
        <a
            (click)="go('university')"
            class="btn btn-primary link-btn btn-fin"
            >Negocios
            <span style="font-style: italic;">Plus</span></a
        >
      `
    }
  ];

  ngOnInit(): void {
  }
  ngAfterViewInit(): void {
    this.renderer.listen(this.el.nativeElement, 'click', (event) => {
      switch (event.target.id) {
        case 'universidad':
          this.go("university");
          break;
        case 'negocios':
          this.go("negocios");
          break;
      }
    } );
  }

  go (path:string) {
    this.route.navigate([path])
    console.log(path);
  }

}
