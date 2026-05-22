import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { Aasesoria } from '@interfaces/aasesoria/aasesoria';
import { Day, Hora } from '@interfaces/agenda/agenda';
import { Ciudad } from '@interfaces/ciudad/ciudad';
import { Mundo } from '@interfaces/ciudad/mundo';
import { Pais } from '@interfaces/pais/pais';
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

@Component({
    selector: 'app-agendar',
    templateUrl: './agendar.component.html',
    styleUrls: ['./agendar.component.scss'],
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, MatAutocompleteModule, MatInputModule, MatDialogModule, MatSnackBarModule],
})
export class AgendarComponent implements OnInit {
    private formBuilder = inject(FormBuilder);
    data = inject<AsesorAgenda>(MAT_DIALOG_DATA, { optional: true });
    private _paisService = inject(PaisesService);
    private _ciudadesService = inject(CiudadesService);
    private _agendaService = inject(AgendaService);
    private _snackBar = inject(MatSnackBar);
    private _aasesoriaService = inject(AasesoriaService);
    private _usuariosService = inject(UsuariosService);
    dialogRef = inject<MatDialogRef<unknown>>(MatDialogRef, { optional: true });

    public agendarForm!: FormGroup;
    public listPaises!: Pais[];
    public listCiudades!: Mundo;
    public listAreas!: Aasesoria[];
    public listAsesor!: AsesorAgenda[];

    public hours: Hora[] = [];
    public filteredAreas!: Observable<Aasesoria[]>;
    public filteredAsesores!: Observable<AsesorAgenda[]>;
    public filteredPaises!: Observable<Pais[]>;
    public filteredCiudades!: Observable<Ciudad[]>;
    public cphone = '+';
    public agenda: Day[] = [];

    public fields: object[] = [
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
    constructor() {
        const data = this.data;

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
                    this.listAreas = res.data as Aasesoria[];
                    this.filteredAreas = this.agendarForm
                    .get('area')!
                    .valueChanges.pipe(
                        startWith(''),
                        map(value => typeof value === 'string' ? value : (value?.area ?? '')),
                        map(name => name ? this._filterAreas(name) : this.listAreas.slice())
                    );
                } else {
                    console.log('Fallo la Carga de las Areas de Asesoria');
                }
            });
        } else {
            this.agenda = this.data.agenda;
        }

        this._paisService.list().subscribe(({ data }) => {
            this.listPaises = data as Pais[];
            this.filteredPaises = this.agendarForm
                .get('pais')!
                .valueChanges.pipe(
                    startWith(''),
                    map(value => typeof value === 'string' ? value : (value?.pais ?? '')),
                    map(name => name ? this._filterPais(name) : this.listPaises.slice())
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
                        map(value => typeof value === 'string' ? value : (value?.apellidos ? value.apellidos + ' ' + value.nombres : '')),
                        map(name => name ? this._filterAsesores(name) : this.listAsesor.slice())
                    );
            } else {
                console.log('Fallo el Resultado');
            }
        })
    }

    loadAgenda(asesor: AsesorAgenda) {
        if (asesor && asesor.agenda) {
            if (asesor.agenda.length === 0) {
                this.openSnackBar(['Disculpe este asesor no tiene agenda disponible'], 'snack-bar-error');
            } else {
                this.agenda = asesor.agenda;
                console.log('Debio Cargar la agenda');

            }
        }
    }


    keyEnter(event: KeyboardEvent) {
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
            this.listCiudades = data as Mundo;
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

    onAreaSelected(event: MatAutocompleteSelectedEvent) {
        const area = event.option.value as Aasesoria;
        this.searchAsesor(area.id);
    }

    onAsesorSelected(event: MatAutocompleteSelectedEvent) {
        const asesor = event.option.value as AsesorAgenda;
        this.loadAgenda(asesor);
    }

    onPaisSelected(event: MatAutocompleteSelectedEvent) {
        const pais = event.option.value as Pais;
        this.reloadCiudades(pais);
    }

    reloadCiudades(pais: Pais) {
        this.agendarForm.get('ciudad')!.setValue({});
        this.cphone = '+' + pais.cphone;
        this.agendarForm.get('codigo')!.setValue(this.cphone);
        if (typeof pais.id !== 'undefined' && pais.id !== null) {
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
    openSnackBar(message: string[] | undefined, classcss: string) {
        this._snackBar.openFromComponent(SnackBarComponent, {
            duration: 5000,
            data: message,
            panelClass: [classcss],
        });
    }

    displayFnAgendaFechas(fechas: Day): string {
        if (!fechas || !fechas.fecha) {
            return '';
        }
        if (typeof fechas.fecha === 'string') {
            return fechas.fecha;
        }
        return fechas.fecha.toISOString();
    }

    displayFnAgendaHoras(hora: Hora): string {
        if (hora && hora.hora) {
            const time = new Date(hora.hora);
            const options: Intl.DateTimeFormatOptions = {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
            };
            return time.toLocaleTimeString('en-US', options);
        }
        return '';
    }

    onFechaSelected(event: MatAutocompleteSelectedEvent) {
        const fecha = event.option.value as Day;
        this.searchHoursMat(fecha);
    }

    searchHoursMat(fecha: Day) {
      if (typeof fecha !== 'undefined') {
        this.agendarForm.get('hora')!.setValue('');
        this.hours = fecha.horas;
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
            const errors = calculateErrors(this.agendarForm, this.fields);
            let message = errors.map((error) => error.message);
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
                    Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$'),
                ],
            ],
            fecha: ['', Validators.required],
            hora: ['', Validators.required],
        });
    }

    close() {
        this.dialogRef?.close();
    }
}
