import { Component, OnDestroy, OnInit, Inject, Optional} from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { AuthService } from '@servicios/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { CustonValidator } from './../../../utils/custon-validators';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { Usuario } from 'src/app/interfaces/usuario/usuario';
import { Pais } from 'src/app/interfaces/pais/pais';
import { Profesion } from 'src/app/interfaces/profesion/profesion';
import { PaisesService } from '@servicios/paises.service';
import { CiudadesService } from '@servicios/ciudades.service';
import { ProfesionesService } from '@servicios/profesiones.service';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { Mundo } from 'src/app/interfaces/ciudad/mundo';
import { Ciudad } from 'src/app/interfaces/ciudad/ciudad';
import { UsuariosService } from '@servicios/usuarios.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Perfil } from '@interfaces/perfil/perfil';
import { PerfilesService } from '@servicios/perfiles.service';
import { RestApi } from '@interfaces/common/rest-api';


@Component({selector: 'app-perfil', templateUrl: './perfil.component.html', styleUrls: ['./perfil.component.scss']})
export class PerfilComponent implements OnInit, OnDestroy {
    public getInfoUser!: Usuario;
    public perfilForm : UntypedFormGroup;
    public hide = true;
    public listPaises! : Pais[];
    public listCiudades! : Mundo;
    public listProfesiones! : Profesion[];
    public listPerfiles!: Perfil[];
    public filteredPaises! : Observable < Pais[] >;;
    public filteredCiudades! : Observable < Ciudad[] >;
    public filteredProfesiones! : Observable < Profesion[] >;
    public userInfo : Usuario;
    public cphone! : string;
    public closable : boolean = false;
    public new : boolean = false;
    public perfilesEnable! : Perfil[];
    public hidePass = true;
    public hideRPass = true;

    public fields : Array < Object > = [
        {   field: 'id',        alias: 'Id del Registro' },
        {   field: 'dni',       alias: 'Documento de Identidad' },
        {   field: 'clave',     alias: 'Clave' },
        {   field: 'rclave',    alias: 'Confirmacion de Clave' },
        {   field: 'nombres',   alias: 'Nombres' },
        {   field: 'apellidos', alias: 'Apellidos' },
        {   field: 'correo',    alias: 'Email' },
        {   field: 'username',  alias: 'Nombre de Usuario' },
        {   field: 'pais',      alias: 'Pais' },
        {   field: 'ciudad',    alias: 'Ciudad' },
        {   field: 'direccion', alias: 'Direccion' },
        {   field: 'tfijo',     alias: 'Telefono Fijo' },
        {   field: 'tmovil',    alias: 'Telefono Movil' },
        {   field: 'profesion', alias: 'Profesion' },
        {   field: 'codigo',    alias: 'Codigo del Pais' },
        {   field: 'cphone',    alias: 'Codigo del Pais' },
        {   field: 'soy',       alias: 'Quien Soy' }
    ];

    constructor(
        @Optional() @Inject(MAT_DIALOG_DATA) public data: any,
        private formBuilder : UntypedFormBuilder,
        private _snackBar : MatSnackBar,
        private _paises : PaisesService,
        private _ciudades : CiudadesService,
        private _profesiones : ProfesionesService,
        private _usuariosService : UsuariosService,
        private _perfilesService: PerfilesService,
        @Optional() public _dialogRef: MatDialogRef<PerfilComponent>
    ) {


        if (data === null) {
            this.userInfo = JSON.parse(localStorage.getItem('userInfo')!) as Usuario;
        } else {
            this.userInfo = data as Usuario;
            this.closable = true;
            console.log('data.id=', data.id);

            if (typeof data.id !== 'undefined') {

                this._perfilesService.listByUser(data.id).subscribe((item: any) => {
                    this.listPerfiles = item.data.perfiles;
                    Object.entries(item.data.activos).forEach(([key, value]:any) => {
                        this.listPerfiles = this.listPerfiles.filter(itemPerfil => itemPerfil.id !== value.id)
                      });
                    this.perfilesEnable = item.data.activos;
                })
            } else {
                this.new = true;
                this._perfilesService.list().subscribe((item: any) => {
                    this.listPerfiles = item.data;
                    this.perfilesEnable = [];
                    // this.perfilesEnable = item.data.activos;
                })
            }
        }


        if (typeof this.userInfo.ciudad !== 'undefined') {
            this.loadCiudades(this.userInfo.ciudad.pais!.id);
            this.cphone = '+' + this.userInfo.ciudad.pais!.cphone;
            // console.log('Informacion de la Ciudad que se va a montar en el formulario', this.userInfo.ciudad.ciudad[0]);
        }

        console.log({"Ciudad": this.userInfo.ciudad?.ciudades[0]});

        this.perfilForm = this.formBuilder.group({
            // Datos Personales
            id: [this.userInfo.id, Validators.required],
            clave: ['', [Validators.minLength(8), Validators.maxLength(20), Validators.pattern("^[a-zA-Z0-9_*+=&%]+$")]],
            rclave: ['', [Validators.minLength(8), Validators.maxLength(20), Validators.pattern("^[a-zA-Z0-9_*+=&%]+$")]],
            nombres: [this.userInfo.nombres, [Validators.required, Validators.minLength(3), Validators.maxLength(20), CustonValidator.isName] ],
            apellidos: [this.userInfo.apellidos, [Validators.required, Validators.minLength(3), Validators.maxLength(20), CustonValidator.isName]],
            dni: [ { value: this.userInfo.dni, disabled: !this.new}, [Validators.required, Validators.pattern("^[a-zA-Z0-9]{7,20}$")]],
            pais: [ (typeof this.userInfo.ciudad !== 'undefined' ? this.userInfo.ciudad.pais : ''), Validators.required ],
            // Comentado para liberar error
            ciudad: [ (typeof this.userInfo.ciudad !== 'undefined' ? this.userInfo.ciudad.ciudades[0] : ''), Validators.required ],
            // ciudad: [ (typeof this.userInfo.ciudad !== 'undefined' ? '' : ''), Validators.required ],
            // pais: [ this.userInfo.ciudad.pais, Validators.required ],
            // ciudad: [ this.userInfo.ciudad.ciudad[0], Validators.required ],
            direccion: [ this.userInfo.direccion, [Validators.required, Validators.minLength(10)] ],
            tfijo: [ this.userInfo.tfijo, Validators.pattern("^[0-9\-]{7,20}$") ],
            tmovil: [ this.userInfo.tmovil, Validators.pattern("^[0-9\-]{7,20}$") ],
            // perfilesActivos: this.formBuilder.array([]),
            // Datos de Cuenta
            correo: [
                { value: this.userInfo.correo, disabled: !this.new },
                [ Validators.required, Validators.minLength(3), Validators.maxLength(70), Validators.pattern("^[a-z0-9!#$%&'*+\/=?^_`{|}~.-]+@[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*$")]
            ],
            // Datos de Profesion
            profesion: [ this.userInfo.profesion, Validators.required ],
            soy: [ this.userInfo.soy, [ Validators.maxLength(470), Validators.pattern("^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ \¡\!\¿\?\.\,\n\r\-]+$") ] ]
        });

    }


    ngOnInit(): void {
        this._paises.list().subscribe(({data}) => {
            this.listPaises = <Pais[]> data;
            console.log('cargo la data de paises');
            this.filteredPaises = this.perfilForm.get('pais')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value.pais)), map(pais => (pais ? this._filterPais(pais) : this.listPaises.slice())),);
        });

        this._profesiones.list().subscribe(({data}) => {
            this.listProfesiones = <Profesion[]> data;
            console.log('cargo la data de Profesiones');
            this.filteredProfesiones = this.perfilForm.get('profesion')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value.profesion)), map(profesion => (profesion ? this._filterProfesiones(profesion) : this.listProfesiones.slice())),);
        });
    }

    keyEnter(event : any) {
        if (typeof this.perfilForm.get('pais')!.value === 'object') {
            if (event.keyCode === 13) {
                console.log('reload ciudades');
                this.reloadCiudades(this.perfilForm.get('pais')!.value);
                console.log('cargando ciudades', this.listCiudades);
            }
        } else {
            console.log('Vaciando Ciudades');
            this.perfilForm.get('ciudad')!.setValue({});
        }
    }

    loadCiudades(idpais : number) {
        this._ciudades.list(idpais).subscribe((data: RestApi) => {
          this.listCiudades =  data.data as Mundo;
          this.filteredCiudades = this.perfilForm.get('ciudad')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value.ciudad)), map(ciudad => (ciudad ? this._filterCiudad(ciudad) : this.listCiudades.ciudades.slice())));
        });
    }

    ngOnDestroy() {
        this.perfilForm.reset();
        if (this._dialogRef) {
            this._dialogRef.close();
        }
    }

    activatePerfil(perfil: any) {
        this.perfilesEnable.push(perfil);
        this.listPerfiles = this.listPerfiles.filter(itemPerfil => itemPerfil.id !== perfil.id)
    }

    desactivatePerfil(perfil:any) {
        this.listPerfiles.push(perfil);
        this.perfilesEnable = this.perfilesEnable.filter(itemPerfil => itemPerfil.id !== perfil.id)

    }

    reloadCiudades(pais : Pais) {
        console.log('pais Seleccionado', pais);

        this.perfilForm.get('ciudad')!.setValue({});
        this.cphone = '+' + pais.cphone;
        // this.perfilForm.get('codigo').setValue(this.cphone);
        if (typeof pais.id !== undefined) {
            this.loadCiudades(pais.id);
        }
    }

    displayFnPais(pais : Pais): string {
        return pais && pais.pais ? pais.pais : '';
    }

    displayFnCiudades(ciudad : Ciudad): string {
        console.log('fnCiudades', ciudad);
        return ciudad && ciudad.ciudad ? ciudad.ciudad : '';
    }

    displayFnProfesiones(profesion : Profesion): string {
        return profesion && profesion.profesion ? profesion.profesion : '';
    }

    private _filterPais(filtroPais : string): Pais[]{
        console.log('filter:', filtroPais);
        const filterValue = filtroPais.toLowerCase();
        return this.listPaises.filter(option => option.pais.toLowerCase().includes(filterValue));
    }

    private _filterCiudad(filtroCiudades : string): Ciudad[]{
        console.log('filter:', filtroCiudades);
        const filterValue = filtroCiudades.toLowerCase();
        return this.listCiudades.ciudades.filter((option: any) => option.ciudad.toLowerCase().includes(filterValue));
    }

    private _filterProfesiones(filtroProfesiones : string): Profesion[]{
        console.log('filter:', filtroProfesiones);
        const filterValue = filtroProfesiones.toLowerCase();
        return this.listProfesiones.filter(option => option.profesion.toLowerCase().includes(filterValue));
    }

    updateInfo() {
        // this.perfilForm.get('perfilesActivos').setValue(this.perfilesEnable);
        // this.perfilForm.controls['perfilesActivos'].setValue(this.perfilesEnable);

        if (this.perfilForm.valid) {
            if (this.closable) {
                const roles: UntypedFormArray = new UntypedFormArray([...this.perfilesEnable.map(item => new UntypedFormControl(item))]);
                this.perfilForm.setControl('perfilesActivos', roles);
            }
            this._usuariosService.updatePerfil(this.perfilForm.getRawValue()).subscribe((data) => {
                if (data.success) {
                    this.openSnackBar(data.message, 'snack-bar-done');
                    if (this.closable) {
                        let dataReturn = {
                            success: data.success,
                            data: data.data[0]
                        }
                        this._dialogRef.close(dataReturn);
                    }
                } else {
                    this.openSnackBar([data.message], 'snack-bar-error');
                }
            })
        } else {
            let errors = calculateErrors(this.perfilForm, this.fields);
            let message: Array < Object > = errors.map(error => error.message);
            if (message.length > 4) {
                message = ['Hay Muchos Campos <strong>Vacios o Invalidos</strong>'];
            }

            this.openSnackBar(message, 'snack-bar-error');
        }
        console.log(this.perfilForm.getRawValue());
    }

    addUser() {
        // Remuevo la Validacion del id Xq es un Registro Nuevo
        this.perfilForm.get('id')!.setValidators(null);
        this.perfilForm.get('id')!.setErrors(null);

        if (this.perfilForm.valid) {
            const roles: UntypedFormArray = new UntypedFormArray([...this.perfilesEnable.map(item => new UntypedFormControl(item))]);
            this.perfilForm.setControl('perfilesActivos', roles);
            this._usuariosService.addInDashboard(this.perfilForm.getRawValue()).subscribe((data: RestApi) => {
                if (data.success) {
                    this.openSnackBar(['Usuario Agregado'], 'snack-bar-done');
                    if (this.closable) {
                        let dataReturn = {
                            success: data.success,
                            data: data.data[0]
                        }
                        this._dialogRef.close(dataReturn);
                    }
                } else {
                    this.openSnackBar([{"message": data.message}], 'snack-bar-error');
                }
            })
        } else {
            let errors = calculateErrors(this.perfilForm, this.fields);
            let message: Array < Object > = errors.map(error => error.message);
            if (message.length > 4) {
                message = ['Hay Muchos Campos <strong>Vacios o Invalidos</strong>'];
            }

            this.openSnackBar(message, 'snack-bar-error');
        }
    }

    countChars() : string {
        if (typeof this.perfilForm.get('soy')!.value != 'undefined' && this.perfilForm.get('soy')!.value != '' && this.perfilForm.get('soy')!.value != null) {
            return ' - ' + this.perfilForm.get('soy')!.value.length + ' Caracteres';
        }
        return '';
    }

    close() {
        this._dialogRef.close();
    }

    /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
    openSnackBar(message : Array < Object >, classcss : string) {
        this._snackBar.openFromComponent(SnackBarComponent, {
            duration: 5000,
            data: message,
            panelClass: [classcss]
        });
    }

}
