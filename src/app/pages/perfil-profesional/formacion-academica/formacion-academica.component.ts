import { Component, Input, OnInit } from '@angular/core';
import { PerfilProfesional } from 'src/app/interfaces/perfil-profesional/perfil-profesional';
import { UsuariosService } from '@servicios/usuarios.service';

@Component({
  selector: 'app-formacion-academica',
  templateUrl: './formacion-academica.component.html',
  styleUrls: ['./formacion-academica.component.scss']
})
export class FormacionAcademicaComponent implements OnInit {
  @Input() data!: PerfilProfesional;
  public showE: Boolean = true;
  public showO: Boolean = true;
  public tipo: null | 'E' | 'O' = null;
  private objTipo = {
    E: 'Pre Grado',
    O: 'Pos Grado'
  };
  constructor(
    private _usuariosService: UsuariosService,

  ) { }

  ngOnInit(): void {
    this._usuariosService.getSharedPerfilProfesional().subscribe((res) => {
      this.data = res;
    });
  }

  nivelAcademico(idTipo: string, tipo:  string) {

    if (idTipo == 'E' && tipo !== this.tipo) {
      this.tipo = 'E';
    }
    if (idTipo == 'O' && tipo !== this.tipo) {
      this.tipo = 'O';




    }
    switch (idTipo) {
      case "E": return 'Pre Grado';
      case "O": return 'Post Grado';
    }
    return '';
    // return this.objTipo + eval(`.${this.tipo!}`) ;
  }
}
