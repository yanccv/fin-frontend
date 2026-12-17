import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { CustonValidator } from '@utils/custon-validators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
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
import { Aasesoria } from '@interfaces/aasesoria/aasesoria';
import { AasesoriaService } from '@servicios/aasesoria.service';
import { RestApi } from '@interfaces/common/rest-api';
import { safeLocalStorage } from '@utils/platform';

function getStorageUserId(): number {
  try {
    const info = safeLocalStorage.getItem('userInfo');
    return info ? JSON.parse(info).id ?? 0 : 0;
  } catch {
    return 0;
  }
}


@Component({selector: 'app-perfil', templateUrl: './perfil.component.html', styleUrls: ['./perfil.component.scss']})
export class PerfilComponent implements OnInit, OnDestroy {
    data = inject<Usuario | null>(MAT_DIALOG_DATA, { optional: true });
    private formBuilder = inject(FormBuilder);
    private _snackBar = inject(MatSnackBar);
    private _paises = inject(PaisesService);
    private _ciudades = inject(CiudadesService);
    private _profesiones = inject(ProfesionesService);
    private _usuariosService = inject(UsuariosService);
    private _perfilesService = inject(PerfilesService);
    private _aasesoriaService = inject(AasesoriaService);
    _dialogRef = inject<MatDialogRef<PerfilComponent>>(MatDialogRef, { optional: true });

    public getInfoUser!: Usuario;
    public perfilForm : FormGroup;
    public hide = true;
    public listPaises! : Pais[];
    public listCiudades! : Mundo;
    public listProfesiones! : Profesion[];
    public listPerfiles: Perfil[] = [];
    public filteredPaises! : Observable < Pais[] >;;
    public filteredCiudades! : Observable < Ciudad[] >;
    public filteredProfesiones! : Observable < Profesion[] >;
    public userInfo!: Usuario;
    public cphone! : string;
    public closable  = false;
    public new  = false;
    public perfilesEnable: Perfil[] = [];
    public listAreas: Aasesoria[] = [];
    public areasEnable: Aasesoria[] = [];
    public hidePass = true;
    public hideRPass = true;

    public fields : object[] = [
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

    constructor() {
        const data = this.data;

        this.perfilForm = this.formBuilder.group({
            id: [null, Validators.required],
            clave: ['', [Validators.minLength(8), Validators.maxLength(20), Validators.pattern("^[a-zA-Z0-9_*+=&%]+$")]],
            rclave: ['', [Validators.minLength(8), Validators.maxLength(20), Validators.pattern("^[a-zA-Z0-9_*+=&%]+$")]],
            nombres: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20), CustonValidator.isName]],
            apellidos: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20), CustonValidator.isName]],
            dni: [{ value: '', disabled: true }, [Validators.required, Validators.pattern("^[a-zA-Z0-9]{7,20}$")]],
            pais: ['', Validators.required],
            ciudad: ['', Validators.required],
            direccion: ['', [Validators.required, Validators.minLength(10)]],
            tfijo: ['', Validators.pattern("^[0-9-]{7,20}$")],
            tmovil: ['', Validators.pattern("^[0-9-]{7,20}$")],
            correo: [{ value: '', disabled: true }, [Validators.required, Validators.minLength(3), Validators.maxLength(70), Validators.pattern("^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+@[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*$")]],
            profesion: ['', Validators.required],
            soy: ['', [Validators.maxLength(470), Validators.pattern("^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ ¡!¿?.,\n\r-]+$")]],
        });

        if (data === null) {
            const userId = getStorageUserId();
            if (userId) {
                this._usuariosService.searchPerfilProfesional(userId).subscribe((res: RestApi) => {
                    if (res.success) {
                        this.populateForm(res.data);
                    }
                });
            }
        } else {
            this.closable = true;
            this.populateForm(data as unknown as Record<string, unknown>);
        }
    }


    ngOnInit(): void {
        this._paises.list().subscribe(({data}) => {
            this.listPaises = data as Pais[];
            console.log('cargo la data de paises');
            this.filteredPaises = this.perfilForm.get('pais')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value.pais)), map(pais => (pais ? this._filterPais(pais) : this.listPaises.slice())),);
        });

        this._profesiones.list().subscribe(({data}) => {
            this.listProfesiones = data as Profesion[];
            console.log('cargo la data de Profesiones');
            this.filteredProfesiones = this.perfilForm.get('profesion')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value.profesion)), map(profesion => (profesion ? this._filterProfesiones(profesion) : this.listProfesiones.slice())),);
        });
    }

    private populateForm(data: Record<string, unknown>): void {
        this.userInfo = data as unknown as Usuario;
        this.new = !data.id;

        const ciudadRaw = data.ciudad as Record<string, unknown> | undefined;
        const ciudadPais = ciudadRaw?.pais as Record<string, unknown> | undefined;
        const ciudadList = Array.isArray(ciudadRaw?.ciudades) ? ciudadRaw.ciudades as Ciudad[] : [];
        const profesionObj = data.profesion as Record<string, unknown> | undefined;

        this.perfilForm.patchValue({
            id: data.id,
            nombres: data.nombres,
            apellidos: data.apellidos,
            dni: data.dni,
            correo: data.correo,
            tmovil: data.tmovil,
            tfijo: data.tfijo,
            direccion: data.direccion,
            pais: ciudadPais ?? '',
            ciudad: ciudadList.length ? ciudadList[0] : '',
            profesion: profesionObj ?? '',
            soy: data.soy,
        });

        if (this.new) {
            this.perfilForm.get('dni')?.enable();
            this.perfilForm.get('correo')?.enable();
        }

        if (ciudadPais) {
            this.loadCiudades(ciudadPais.id as number);
            this.cphone = '+' + (ciudadPais.cphone ?? '');
        }

        this.loadPerfilesData(data.id as number);
        this.loadAreasData(data);
    }

    private loadPerfilesData(userId: number): void {
        this._perfilesService.listByUser(userId).subscribe((item: RestApi) => {
            if (item.success) {
                const perfiles = Array.isArray(item.data?.perfiles) ? item.data.perfiles as Perfil[] : [];
                const activos = Array.isArray(item.data?.activos) ? item.data.activos as Perfil[] : [];
                this.listPerfiles = perfiles.filter((p: Perfil) => !activos.some((a: Perfil) => a.id === p.id));
                this.perfilesEnable = activos;
            }
        });
    }

    private loadAreasData(data: Record<string, unknown>): void {
        this._aasesoriaService.listAvailable(data.id as number).subscribe((res: RestApi) => {
            if (res.success) {
                this.listAreas = Array.isArray(res.data) ? res.data as Aasesoria[] : [];
            }
        });
        const areas = data['areas'] as Aasesoria[];
        if (Array.isArray(areas)) {
            this.areasEnable = areas;
        } else {
            this._aasesoriaService.listByUser(data.id as number).subscribe((res: RestApi) => {
                if (res.success) {
                    this.areasEnable = Array.isArray(res.data) ? res.data as Aasesoria[] : [];
                }
            });
        }
    }

    keyEnter(event : KeyboardEvent) {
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

    activatePerfil(perfil: Perfil) {
        this.perfilesEnable = [...this.perfilesEnable, perfil];
        this.listPerfiles = this.listPerfiles.filter(itemPerfil => itemPerfil.id !== perfil.id)
    }

    desactivatePerfil(perfil: Perfil) {
        this.listPerfiles = [...this.listPerfiles, perfil];
        this.perfilesEnable = this.perfilesEnable.filter(itemPerfil => itemPerfil.id !== perfil.id)

    }

    activateArea(area: Aasesoria) {
        this.areasEnable = [...this.areasEnable, area];
        this.listAreas = this.listAreas.filter(a => a.id !== area.id);
    }

    desactivateArea(area: Aasesoria) {
        this.areasEnable = this.areasEnable.filter(a => a.id !== area.id);
        this.listAreas = [...this.listAreas, area];
    }

    reloadCiudades(pais : Pais) {
        console.log('pais Seleccionado', pais);

        this.perfilForm.get('ciudad')!.setValue({});
        this.cphone = '+' + pais.cphone;
        if (typeof pais.id !== 'undefined') {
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
        return this.listCiudades.ciudades.filter((option: Ciudad) => option.ciudad.toLowerCase().includes(filterValue));
    }

    private _filterProfesiones(filtroProfesiones : string): Profesion[]{
        console.log('filter:', filtroProfesiones);
        const filterValue = filtroProfesiones.toLowerCase();
        return this.listProfesiones.filter(option => option.profesion.toLowerCase().includes(filterValue));
    }

    updateInfo() {
        if (this.perfilForm.valid) {
            const raw = this.perfilForm.getRawValue();
            const payload: Record<string, unknown> = {
                id: raw.id,
                nombres: raw.nombres,
                apellidos: raw.apellidos,
                dni: raw.dni,
                correo: raw.correo,
                tmovil: raw.tmovil,
                tfijo: raw.tfijo,
                direccion: raw.direccion,
                soy: raw.soy,
                ciudad: typeof raw.ciudad === 'object' && raw.ciudad ? raw.ciudad.ciudad : raw.ciudad,
                idciudad: typeof raw.ciudad === 'object' && raw.ciudad ? raw.ciudad.id : undefined,
                idprofesion: typeof raw.profesion === 'object' && raw.profesion ? raw.profesion.id : undefined,
                clave: raw.clave,
                rclave: raw.rclave,
            };
            if (this.closable) {
                const roles: FormArray = new FormArray([...this.perfilesEnable.map(item => new FormControl(item))]);
                this.perfilForm.setControl('perfilesActivos', roles);
                payload.perfilesActivos = this.perfilesEnable.map(p => ({ id: p.id }));
            }
            if (this.areasEnable) {
                payload.areas = this.areasEnable.map(a => ({ id: a.id }));
            }
            this._usuariosService.updatePerfil(payload).subscribe((data) => {
                if (data.success) {
                    this.openSnackBar(data.message, 'snack-bar-done');
                    if (this.closable) {
                        const dataReturn = {
                            success: data.success,
                            data: data.data[0]
                        }
                        this._dialogRef?.close(dataReturn);
                    }
                } else {
                    this.openSnackBar([data.message], 'snack-bar-error');
                }
            })
        } else {
            const errors = calculateErrors(this.perfilForm, this.fields);
            let message = errors.map(error => error.message);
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
            const roles: FormArray = new FormArray([...this.perfilesEnable.map(item => new FormControl(item))]);
            this.perfilForm.setControl('perfilesActivos', roles);
            this._usuariosService.addInDashboard(this.perfilForm.getRawValue()).subscribe((data: RestApi) => {
                if (data.success) {
                    this.openSnackBar(['Usuario Agregado'], 'snack-bar-done');
                    if (this.closable) {
                        const dataReturn = {
                            success: data.success,
                            data: data.data[0]
                        }
                        this._dialogRef?.close(dataReturn);
                    }
                } else {
                    this.openSnackBar([{"message": data.message}], 'snack-bar-error');
                }
            })
        } else {
            const errors = calculateErrors(this.perfilForm, this.fields);
            let message = errors.map(error => error.message);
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
    this._dialogRef?.close();
  }

  selectedAction: { [key: number]: string } = {};

  onActionChange(menuId: number, action: string): void {
    this.selectedAction[menuId] = action;
  }

  saveOverrides() {
    const overrides = [];
    for (const [menuId, action] of Object.entries(this.selectedAction)) {
      if (action) {
        overrides.push({ idmenu: Number(menuId), action });
      }
    }

    if (overrides.length === 0) {
      this.openSnackBar(['No hay permisos para guardar'], 'snack-bar-error');
      return;
    }

    if (!this.data) {
      this.openSnackBar(['No hay datos de perfil'], 'snack-bar-error');
      return;
    }

    this._perfilesService.saveOverrides(this.data.id, overrides).subscribe((res: RestApi) => {
      if (res.success) {
        this.openSnackBar(['Permisos actualizados'], 'snack-bar-done');
        this._dialogRef?.close(res.data);
      } else {
        this.openSnackBar([res.message], 'snack-bar-error');
      }
    });
  }

    /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
    openSnackBar(message : unknown[] | string, classcss : string) {
        this._snackBar.openFromComponent(SnackBarComponent, {
            duration: 5000,
            data: message,
            panelClass: [classcss]
        });
    }

}
