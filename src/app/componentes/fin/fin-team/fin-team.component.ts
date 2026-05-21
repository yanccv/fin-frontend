import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { Asesor } from 'src/app/interfaces/usuario/asesores';
import { UsuariosService } from 'src/app/servicios/usuarios.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-fin-team',
  templateUrl: './fin-team.component.html',
  styleUrls: ['./fin-team.component.scss']
})
export class FinTeamComponent implements OnInit {
  public asesoresList: Asesor[] = [];

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    // autoplay: true,
    navSpeed: 2000,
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
        items: 4
      }
    },
    nav: true
  };

  constructor(
    private _route: Router,
    private _usuariosService: UsuariosService,

  ) { }

  ngOnInit() {
    this._usuariosService.getAllAsesores().subscribe( (res) => {
        if (res.success) {
            this.asesoresList = res.data as Asesor[];
            this.customOptions.items = this.asesoresList.length;
            // this.SlideOptions.items = this.asesoresList.length;
        } else {
            console.log('Fail', res.message);

        }
    })
  }

  getPathFoto(src?:string) {
    return environment.backendApiUrl + src;
  }

  goPerfilProfesional(id: number) {
    console.log('Team Id:',id);

    // this._route.navigate();
    this._route.navigateByUrl('/perfil-profesional/'+ id).then(() => {
      window.scrollTo(0, 0); // Lleva la página al principio al cargar la segunda página
    });
  }



}
