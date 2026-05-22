import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { PerfilProfesional } from 'src/app/interfaces/perfil-profesional/perfil-profesional';
import { UsuariosService } from '@servicios/usuarios.service';
import { environment } from 'src/environments/environment';
import { AgendarComponent } from '../agendar/agendar.component';
import { AsesorAgenda } from '@interfaces/usuario/asesores';

@Component({selector: 'app-informacion-personal', templateUrl: './informacion-personal.component.html', styleUrls: ['./informacion-personal.component.scss']})
export class InformacionPersonalComponent {
    private _usuariosService = inject(UsuariosService);
    private _dialog = inject(MatDialog);
    private _data = toSignal(this._usuariosService.getSharedPerfilProfesional());

    protected get data(): PerfilProfesional | undefined {
      return this._data() ?? undefined;
    }

    private asesorData = computed<AsesorAgenda | undefined>(() => {
        const d = this._data();
        if (!d) return undefined;
        return { id: d.id, nombres: d.nombres, apellidos: d.apellidos, agenda: d.openAgenda };
    });

    public bUrl = environment.backendApiUrl;

    cita() {
        const ad = this.asesorData();
        if (!ad) return;
        const dialogRef = this._dialog.open(AgendarComponent, {
            width: '750px',
            data: ad
        });
        dialogRef.afterClosed().subscribe(() => {
        });
    }
}
