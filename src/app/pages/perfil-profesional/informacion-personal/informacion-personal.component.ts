import {Component, Input, OnInit, OnDestroy} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {Observable} from 'rxjs';
import {PerfilProfesional} from 'src/app/interfaces/perfil-profesional/perfil-profesional';
import {UsuariosService} from '@servicios/usuarios.service';
import {environment} from 'src/environments/environment';
import {AgendarComponent} from '../agendar/agendar.component';
import { AsesorAgenda } from '@interfaces/usuario/asesores';

@Component({selector: 'app-informacion-personal', templateUrl: './informacion-personal.component.html', styleUrls: ['./informacion-personal.component.scss']})
export class InformacionPersonalComponent implements OnInit, OnDestroy {
    @Input() data! : PerfilProfesional;
    private asesorData!: AsesorAgenda;
    public bUrl = environment.backendApiUrl;
    constructor(private _usuariosService : UsuariosService, private _dialog : MatDialog) {
        console.log('Data Input informacion Personal:', this.data);
    }

    ngOnInit(): void {
        this._usuariosService.getSharedPerfilProfesional().subscribe((resPerfilProfesional) => {
            if (typeof resPerfilProfesional !== undefined && resPerfilProfesional !== null) {
                console.log('Url Imagen Foto de Perfil:[',resPerfilProfesional.foto,']');

                this.data = resPerfilProfesional;
                this.data.foto = resPerfilProfesional.foto;
                this.asesorData = { id: this.data.id, nombres: this.data.nombres, apellidos: this.data.apellidos, agenda: this.data.openAgenda }
            }
        })
    }

    cita() {
        const dialogRef = this._dialog.open(AgendarComponent, {
            width: '750px',
            data: this.asesorData
        });
        dialogRef.afterClosed().subscribe(res => {
            // if (typeof res !== 'undefined') {
            // this.formacion = res;
            // this.estudios.data = this.formacion;
            // }
        });
    }

    ngOnDestroy(): void {
        console.log('onDestroy informacion ');
    }
}
