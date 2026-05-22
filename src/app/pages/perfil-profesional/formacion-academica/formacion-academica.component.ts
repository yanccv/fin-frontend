import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PerfilProfesional } from 'src/app/interfaces/perfil-profesional/perfil-profesional';
import { UsuariosService } from '@servicios/usuarios.service';

@Component({
  selector: 'app-formacion-academica',
  templateUrl: './formacion-academica.component.html',
  styleUrls: ['./formacion-academica.component.scss']
})
export class FormacionAcademicaComponent {
  private _usuariosService = inject(UsuariosService);
  private _data = toSignal(this._usuariosService.getSharedPerfilProfesional());

  protected get data(): PerfilProfesional | undefined {
    return this._data() ?? undefined;
  }

  public showE = true;
  public showO = true;
  public tipo: null | 'E' | 'O' = null;
  private objTipo = {
    E: 'Pre Grado',
    O: 'Pos Grado'
  };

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
  }
}
