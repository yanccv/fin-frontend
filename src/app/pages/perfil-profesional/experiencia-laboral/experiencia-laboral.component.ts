import { Component, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PerfilProfesional } from 'src/app/interfaces/perfil-profesional/perfil-profesional';
import { UsuariosService } from '@servicios/usuarios.service';
import { environment } from 'src/environments/environment';
import { OwlOptions } from 'ngx-owl-carousel-o';


@Component({
  selector: 'app-experiencia-laboral',
  templateUrl: './experiencia-laboral.component.html',
  styleUrls: ['./experiencia-laboral.component.scss']
})
export class ExperienciaLaboralComponent {
  private _usuariosService = inject(UsuariosService);
  private _data = toSignal(this._usuariosService.getSharedPerfilProfesional());

  protected get data(): PerfilProfesional | undefined {
    return this._data() ?? undefined;
  }

  title = 'owlcarouselinAngular';

  SlideOptions: OwlOptions  = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 10000,
    navText: ['<', '>'],
    responsive: {
      0: { items: 1 },
      400: { items: 2 },
      740: { items: 3 },
      940: { items: 3 }
    },
    items: 3,
    autoplay: true,
  };

  constructor() {
    effect(() => {
      const d = this._data();
      if (d?.experiencia?.length) {
        this.SlideOptions.items = d.experiencia.length;
      }
    });
  }

  createUrl(file: string | null | undefined) {
    if (typeof file == 'string') {
      if (this.isInArray(environment.extImages, file.split('.').pop()!)) {
        return environment.backendApiUrl + file;
      } else {
        return environment.backendApiUrl + environment.backendPathUtils + file.split('.').pop() +'.svg'
      }
    } else {
      return environment.images.jobDefault;
    }
  }

  creatPathFile(file: string) {
    return environment.backendApiUrl + file;
  }

  isInArray(arrayExt: string[], ext: string) {
    return arrayExt.indexOf(ext.toLowerCase()) > -1;
  }
}
