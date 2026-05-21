import { Component, Inject, OnInit, Optional } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Aasesoria } from '@interfaces/aasesoria/aasesoria';
import { Hora } from '@interfaces/agenda/agenda';
import { Ciudad } from '@interfaces/ciudad/ciudad';
import { Mundo } from '@interfaces/ciudad/mundo';
import { Pais } from '@interfaces/pais/pais';
import { PerfilProfesional } from '@interfaces/perfil-profesional/perfil-profesional';
import { AasesoriaService } from '@servicios/aasesoria.service';
import { AgendaService } from '@servicios/agenda.service';
import { CiudadesService } from '@servicios/ciudades.service';
import { PaisesService } from '@servicios/paises.service';
import { UsuariosService } from '@servicios/usuarios.service';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { AsesorAgenda, Asesor } from '@interfaces/usuario/asesores';
import { FinPensarComponent } from '@componentes/fin/fin-pensar/fin-pensar.component';

@Component({
    selector: 'app-agendar',
    templateUrl: './agendar.component.html',
    styleUrls: ['./agendar.component.scss'],
})
export class AgendarComponent implements OnInit {
    public agendarForm!: UntypedFormGroup;
    public listPaises!: Pais[];
    public listCiudades!: Mundo;
    public listAreas!: Aasesoria[];
    public listAsesor!: AsesorAgenda[];

    public hours: Hora[] = [];
    public filteredAreas!: Observable<Aasesoria[]>;
    // public filteredAsesores!: Observable<Asesores[]>;
    public filteredAsesores!: Observable<AsesorAgenda[]>;
    public filteredPaises!: Observable<Pais[]>;
    public filteredCiudades!: Observable<Ciudad[]>;
    public cphone: string = '+';
    public agenda: any = [];

    public fields: Array<Object> = [
        { field: 'area', alias: 'Area de asesoria',},
        { field: 'asesor', alias: 'Asesor',},
        { field: 'nombre', alias: 'Nombre',},
        { field: 'correo', alias: 'Email', },
        { field: 'pais', alias: 'Pais', },
        { field: 'ciudad', alias: 'Ciudad', },
        { field: 'telefono', alias: 'Telefono', },
        { field: 'codigo', alias: 'Codigo del Pais', },
        { field: 'cphone', alias: 'Codigo del Pais', },
        { field: 'asunto', alias: 'Asunto', },
        { field: 'fecha', alias: 'Fecha', },
        { field: 'hora', alias: 'Hora', },
    ];
    constructor(
        private formBuilder: UntypedFormBuilder,
        @Optional() @Inject(MAT_DIALOG_DATA) public data: AsesorAgenda,
        private _paisService: PaisesService,
        private _ciudadesService: CiudadesService,
        private _agendaService: AgendaService,
        private _snackBar: MatSnackBar,
        private _aasesoriaService: AasesoriaService,
        private _usuariosService: UsuariosService,
        @Optional()  public dialogRef: MatDialogRef<PerfilProfesional|FinPensarComponent>
    ) {
        if (typeof data !== 'undefined' && data !== null) {
          console.log({"typeofData": typeof data, "data": data});

          if (data.agenda) {
            this.agenda = Object.values(data.agenda);
          }
        }
        console.log({'typeofDataAgenda': typeof this.agenda });
        this.createForm();
    }



    ngOnInit(): void {
        console.log({"dataRecibida": this.data});

        if (typeof this.data === 'undefined' || this.data === null) {
            this._aasesoriaService.list().subscribe((res) => {
                if (res.success) {
                    console.log({"CargaDataAreas": res.data});
                    this.listAreas = <Aasesoria[]> res.data;
                    this.filteredAreas = this.agendarForm
                    .get('area')!
                    .valueChanges.pipe(
                        startWith(''),
                        map((value) =>
                          typeof value === 'string'
                          ? value
                          : (value === null ? '' : (typeof value.area === 'undefined' ? value.area : ''))
                        ),
                        map((area) =>
                            area ? this._filterAreas(area) : this.listAreas.slice()
                        )
                    );
                } else {
                    console.log('Fallo la Carga de las Areas de Asesoria');
                }
            });
        } else {
            this.agenda = this.data.agenda;
        }

        this._paisService.list().subscribe(({ data }) => {
            this.listPaises = <Pais[]>data;
            this.filteredPaises = this.agendarForm
                .get('pais')!
                .valueChanges.pipe(
                    startWith(''),
                    map((value) =>
                        typeof value === 'string'
                          ? value
                          : (value === null ? '' : (typeof value.pais === 'undefined' ? value.pais : ''))
                    ),
                    map((pais) =>
                        pais ? this._filterPais(pais) : this.listPaises.slice()
                    )
            );
        });
    }

    private _filterAreas(filtroAreas: string): Aasesoria[] {
      const filterValue = filtroAreas.toLowerCase();
      return this.listAreas.filter((option) =>
          option.area.toLowerCase().includes(filterValue)
      );
    }

    private _filterAsesores(filtroAsesores: string): AsesorAgenda[] {
        const filterValue = filtroAsesores.toLowerCase();
        return this.listAsesor.filter((option) =>
            option.id.toString().toLowerCase().includes(filterValue)
        );
      }

    private _filterPais(filtroPais: string): Pais[] {
        const filterValue = filtroPais.toLowerCase();
        return this.listPaises.filter((option) =>
            option.pais.toLowerCase().includes(filterValue)
        );
    }

    private _filterCiudad(filtroCiudades: string): Ciudad[] {
        console.log('filter:', filtroCiudades);
        const filterValue = filtroCiudades.toLowerCase();
        return this.listCiudades.ciudades.filter((option) =>
            option.ciudad.toLowerCase().includes(filterValue)
        );
    }

    searchAsesor(id: number) {
        this._usuariosService.getUsersByAasesoria(id).subscribe((res) => {
            if (res.success) {
                this.listAsesor = res.data;
                this.filteredAsesores = this.agendarForm
                    .get('asesor')!
                    .valueChanges.pipe(
                        startWith(''),
                        map((value) =>
                            typeof value === 'string'
                            ? value
                            : (value === null ? null : (typeof value.apellidos === 'undefined' ? value.apellidos + '' + value.nombres : ''))
                        ),
                        map((asesor) =>
                            asesor ? this._filterAsesores(asesor) : this.listAsesor.slice()
                        )
                    );
            } else {
                console.log('Fallo el Resultado');
            }
        })
    }

    loadAgenda(asesor: any) {
        if (asesor && asesor.agenda) {
            if (asesor.agenda.length === 0) {
                this.openSnackBar(['Disculpe este asesor no tiene agenda disponible'], 'snack-bar-error');
            } else {
                this.agenda = asesor.agenda;
                console.log('Debio Cargar la agenda');

            }
        }
    }


    keyEnter(event: any) {
        if (typeof this.agendarForm.get('pais')!.value === 'object') {
            if (event.keyCode === 13) {
                this.reloadCiudades(this.agendarForm.get('pais')!.value);
            }
        } else {
            this.agendarForm.get('ciudad')!.setValue({});
        }
    }

    loadCiudades(idpais: number) {
        this._ciudadesService.list(idpais).subscribe(({ data }) => {
            this.listCiudades = <Mundo>data;
            this.filteredCiudades = this.agendarForm
                .get('ciudad')!
                .valueChanges.pipe(
                    startWith(''),
                    map((value) =>
                    typeof value === 'string'
                    ? value
                    : (value === null ? '' : (typeof value.ciudad === 'undefined' ? value.ciudad  : ''))
                    ),
                    map((ciudad) =>
                        ciudad
                            ? this._filterCiudad(ciudad)
                            : this.listCiudades['ciudades'].slice()
                    )
                );
        });
    }

    displayFnArea(area: Aasesoria): string {
      return area && area.area ? area.area : '';
    }

    displayFnAsesores(asesores: Asesor): string {
        return asesores && asesores.apellidos && asesores.nombres ? asesores.apellidos + ' ' + asesores.nombres  : '';
    }

    displayFnPais(pais: Pais): string {
        return pais && pais.pais ? pais.pais : '';
    }

    reloadCiudades(pais: Pais) {
        this.agendarForm.get('ciudad')!.setValue({});
        this.cphone = '+' + pais.cphone;
        this.agendarForm.get('codigo')!.setValue(this.cphone);
        if (typeof pais.id !== undefined && typeof pais.id !== null) {
            this.loadCiudades(pais.id);
        }
    }

    displayFnCiudades(ciudad: Ciudad): string {
        return ciudad && ciudad.ciudad ? ciudad.ciudad : '';
    }

    /**
     * @param message array con los mensajes que se quieren mostrar
     * @param classcss info|error
     */
    openSnackBar(message: Array<Object>, classcss: string) {
        this._snackBar.openFromComponent(SnackBarComponent, {
            duration: 5000,
            data: message,
            panelClass: [classcss],
        });
    }

    displayFnAgendaFechas(fechas: any): string {
        return fechas && fechas.fecha ? fechas.fecha : '';
    }

    displayFnAgendaHoras(hora: Hora): string {
        if (hora && hora.hora) {
            let time = new Date(hora.hora);
            const options: Intl.DateTimeFormatOptions = {
                hour: '2-digit',
                minute: '2-digit',
            };
            return time.toLocaleTimeString('en-US', options);
        }
        return '';
    }

    searchHoursMat(fecha: any) {
      if (typeof fecha !== 'undefined') {
        this.agendarForm.get('hora')!.setValue('');
        this.hours = fecha.hora;
      }
    }

    saveCita() {
        if (this.agendarForm.valid) {
            this._agendaService.saveCita(this.agendarForm.value).subscribe( (res) => {
                if (res.success === true) {
                    this.openSnackBar(res.message, 'snack-bar-done');
                    this.agendarForm.reset();
                    this.agenda = [];
                    this.hours = [];
                    this.close();
                } else {
                    this.openSnackBar(res.message, 'snack-bar-error');
                }
            })
            console.log(this.agendarForm.value);
        } else {
            let errors = calculateErrors(this.agendarForm, this.fields);
            let message: Array<Object> = errors.map((error) => error.message);
            if (message.length > 4) {
                message = [
                    'Hay Muchos Campos <strong>Vacios o Invalidos</strong>',
                ];
            }
            this.openSnackBar(message, 'snack-bar-error');
        }
    }

    createForm() {
        this.agendarForm = this.formBuilder.group({
            area: [''],
            asesor: [''],
            nombre: [
                '',
                [
                    Validators.required,
                    Validators.minLength(3),
                    Validators.maxLength(40),
                    Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$'),
                ],
            ],
            correo: [
                '',
                [
                    Validators.required,
                    Validators.minLength(3),
                    Validators.maxLength(70),
                    Validators.pattern(
                        "^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+@[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*$"
                    ),
                ],
            ],
            pais: ['', Validators.required],
            ciudad: ['', Validators.required],
            codigo: '',
            telefono: [
                '',
                [
                    Validators.required,
                    Validators.minLength(10),
                    Validators.maxLength(14),
                    Validators.pattern('^[0-9-]+$'),
                ],
            ],
            asunto: [
                '',
                [
                    Validators.required,
                    Validators.minLength(3),
                    Validators.maxLength(100),
                    ,
                    Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$'),
                ],
            ],
            fecha: ['', Validators.required],
            hora: ['', Validators.required],
        });
    }

    close() {
        this.dialogRef.close();
    }
}
