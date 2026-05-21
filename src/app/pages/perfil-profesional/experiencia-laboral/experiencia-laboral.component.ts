import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { PerfilProfesional } from 'src/app/interfaces/perfil-profesional/perfil-profesional';
import { UsuariosService } from '@servicios/usuarios.service';
import { environment } from 'src/environments/environment';
import { OwlOptions } from 'ngx-owl-carousel-o';


@Component({
  selector: 'app-experiencia-laboral',
  templateUrl: './experiencia-laboral.component.html',
  styleUrls: ['./experiencia-laboral.component.scss']
})
export class ExperienciaLaboralComponent implements OnInit, AfterViewInit {
  @Input() data!: PerfilProfesional;


  title = 'owlcarouselinAngular';

  SlideOptions: OwlOptions  = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    // autoplay: true,
    navSpeed: 10000,
    navText: ['<', '>'],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 3
      }
    },
    items: 3,
    autoplay: true,

  };

  constructor(private _usuariosService: UsuariosService) { }

  ngOnInit(): void {

  }

  ngAfterViewInit(): void {
    this._usuariosService.getSharedPerfilProfesional().subscribe( (resPerfilProfesional) => {
      if (resPerfilProfesional !== null) {
          this.data = resPerfilProfesional;
          console.log('Experiencia: ',this.data.experiencia);
          this.SlideOptions.items = this.data.experiencia.length;
      }
    })
  }

  createUrl(file: any) {
    if (typeof file == 'string') {
      if (this.isInArray(environment.extImages, file.split('.').pop()!)) {
        return environment.backendApiUrl + file;
      } else {
        return environment.backendApiUrl + environment.backendPathUtils + file.split('.').pop() +'.svg'
      }
    } else {
      return environment.images.jobDefault;
    }
    // return false;
  }

  creatPathFile(file: any) {
    return environment.backendApiUrl + file;
  }


  /**
   * comprueba si la extension del archivo esta entre las permitidas
   * @param arrayExt Extensiones Permitidas
   * @param ext string de la extension a validar
   * @returns true | false
   */
  isInArray(arrayExt: string[], ext: string) {
    return arrayExt.indexOf(ext.toLowerCase()) > -1;
  }
}
