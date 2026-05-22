import { AfterViewInit, Component, ElementRef, OnInit, Renderer2, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { InfoCarrousel } from 'src/app/interfaces/info-carrousel';

@Component({
  selector: 'app-carousel-fw-university',
  templateUrl: './university-carousel-fw.component.html',
  styleUrls: ['./university-carousel-fw.component.scss']
})
export class UniversityCarouselFwComponent implements OnInit, AfterViewInit {
  sanitizer = inject(DomSanitizer);
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);
  private route = inject(Router);

  public listImages: InfoCarrousel[] = [
    {
      id:1,
      src: '/assets/images/carousel/1.jpg',
      title: 'Somos <span style="font-weight: bold; color: #ff0103;">Formación</span> adaptada a tus requerimientos ',
      subtitle: "¿Quieres alcanzar tus metas profesionales?",
      content: `
          <br>
          <p style="color:white; text-align: 'center';">
              Ofrecemos una amplia gama de programas educativos personalizados, que te permitirán formarte de manera efectiva y alcanzar tus objetivos.
              Nuestros programas 100% en línea, te permite estudiar desde cualquier lugar y en cualquier momento.
          </p>
          <p style="color:white; text-align: 'center';">
              Además, contamos con el respaldo de universidades líderes, lo que garantiza que nuestros programas cumplen con los más altos estándares de calidad educativa.
          </p>
          <span>
              ¡Inscríbete hoy y empieza a crear tu futuro profesional!
          </span>
          <br><br>
          <a
              id="fin-home"
              class="btn btn-primary link-btn btn-fin"

              >Fondo Interactivo de Negocios</a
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
      title: 'Ayudamos a convertir <span style="font-weight: bold; color: #ff0103;">Ideas</span> en <span style="font-weight: bold; color: #ff0103;">Realidad</span>',
      subtitle: "¿Quieres alcanzar tus metas profesionales?",
      content: `
        <br>
        <p style="color:white; text-align: 'center';">
            Nuestros programas de formación te brindan todas las herramientas que necesitas para desarrollar tu proyecto de manera exitosa, desde la definición de tu idea hasta la creación de un plan de negocio viable.
        </p>
        <p style="color:white; text-align: 'center';">
            Contamos con un equipo de expertos en emprendimiento que te guiarán paso a paso en este apasionante camino. <br><br> <span>¡Inscríbete hoy y empieza a crear tu futuro empresarial!</span>
        </p>
        <br>
          <a
              id="fin-home"
              class="btn btn-primary link-btn btn-fin"
              >Fondo Interactivo de Negocios</a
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
      title: 'Somos <span style="font-weight: bold; color: #ff0103;">Formación</span>, <span style="font-weight: bold; color: #ff0103;">Asesoría</span> y <span style="font-weight: bold; color: #ff0103;">Comunidad</span> en línea',
      subtitle: "Tu camino al éxito emprendedor",
      content: `
          <br>
          <p style="color:white; text-align: 'center';">
            Nuestros programas en línea te brindan las herramientas y el conocimiento que necesitas para crear un negocio sólido y sostenible.
            Además, nuestro equipo de expertos en emprendimiento te asesorará de forma integral, brindándote apoyo en todas las áreas clave de tu negocio.
            Y para que puedas conectarte con otros emprendedores y compartir tus experiencias, te ofrecemos una red social privada.
            <br><br>
            ¡Empieza hoy mismo tu camino hacia el éxito emprendedor!
          </p>
          <br>
          <a
              id="fin-home"
              class="btn btn-primary link-btn btn-fin"

              >Fondo Interactivo de Negocios</a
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
      if (event.target.id === "fin-home") {
        this.go("/");
      }
    } );
  }

  go (path:string) {
    this.route.navigate([path])
    console.log(path);
  }

}
