import { Component, OnInit, inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';
import { calculateErrors } from 'src/app/utils/get-error-validators';
// Interfaces
import { Mundo } from 'src/app/interfaces/ciudad/mundo';
import { Ciudad } from 'src/app/interfaces/ciudad/ciudad';
import { DetailsSession } from 'src/app/interfaces/session/details-session';
import { Pais } from 'src/app/interfaces/pais/pais';
import { Profesion } from 'src/app/interfaces/profesion/profesion';
import { Usuario } from 'src/app/interfaces/usuario/usuario';

// Servicios
import { PaisesService } from '@servicios/paises.service';
import { CiudadesService } from '@servicios/ciudades.service';
import { ProfesionesService } from '@servicios/profesiones.service';
import { UsuariosService } from '@servicios/usuarios.service';

import { Observable } from 'rxjs';
import { map, startWith} from 'rxjs/operators';

import { MatSnackBar } from '@angular/material/snack-bar';

import { Router } from '@angular/router';
import { AuthService } from '@servicios/auth.service';
import { UniversityCoursePreviewCardsComponent } from '../university-course-preview/university-course-preview.component';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { RestApi } from '@interfaces/common/rest-api';
import { environment } from 'src/environments/environment';
import { safeLocalStorage, isBrowser } from '@utils/platform';

@Component({
  selector: 'app-university-course-register',
  templateUrl: './university-course-register.component.html',
  styleUrls: ['./university-course-register.component.scss']
})
export class UniversityCourseRegisterComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private _paises = inject(PaisesService);
  private _ciudades = inject(CiudadesService);
  private _profesiones = inject(ProfesionesService);
  private _usuario = inject(UsuariosService);
  private _snackBar = inject(MatSnackBar);
  private _router = inject(Router);
  private _authService = inject(AuthService);
  _dialog = inject<MatDialogRef<UniversityCoursePreviewCardsComponent>>(MatDialogRef);
  data = inject<DetailsSession>(MAT_DIALOG_DATA);


  public detailsSession: DetailsSession[] = [];
  public panelOpenState = false;
  public perfilForm: FormGroup = new FormGroup({});
  public loginForm: FormGroup  = new FormGroup({});
  public hide = true;
  public listPaises: Pais[] = [];
  public listCiudades: Mundo = {} as Mundo;
  public listProfesiones: Profesion[] = [];
  public filteredPaises!: Observable<Pais[]>;
  public filteredCiudades!: Observable<Ciudad[]>;
  public filteredProfesiones!: Observable<Profesion[]>;
  public userInfo: Usuario = {} as Usuario;
  public cphone = '+';
  public key: string = environment.captcha.key;

    isBrowser() { return isBrowser(); }

  public fields: object[] = [
    {field:'dni', alias:'Documento de Identidad'},
    {field:'nombres', alias:'Nombres'},
    {field:'apellidos', alias:'Apellidos'},
    {field:'correo', alias:'Email'},
    {field:'username', alias:'Nombre de Usuario'},
    {field:'clave', alias:'Clave'},
    {field:'pais' , alias:'Pais' },
    {field:'ciudad' , alias:'Ciudad' },
    {field:'tmovil' , alias:'Telefono Movil' },
    {field:'profesion' , alias:'Profesion' },
    {field:'codigo' , alias:'Codigo del Pais' },
    {field:'recaptchaReactive', alias: 'Captcha', message: 'Debe resolverse para continuar' }
  ];

  public fieldsSignIn: object[] = [
    { field:'email', alias:'Email'},
    { field:'pass', alias:'Clave'},
    { field:'recaptchaReactiveLogin', alias:'Captcha', message: 'Debe resolverse para continuar' },
  ];

  // Datos de Cuenta
  constructor() {
    console.log({'DataIn': this.data});

  }

  ngOnInit(): void {

    this.loginForm = this.formBuilder.group({
      email: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(70),
        Validators.pattern("^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+@[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*$")
      ]],
      pass:  ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
      ]],
      recaptchaReactiveLogin: ['', Validators.required]
    });

    this.perfilForm = this.formBuilder.group({
      // Datos Personales
      dni: ['', [ Validators.required, Validators.minLength(7), Validators.maxLength(20), Validators.pattern("^[a-zA-Z0-9]{7,20}$") ] ],
      nombres: ['', [ Validators.required, Validators.minLength(3), Validators.maxLength(20), Validators.pattern("^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$") ] ],
      apellidos: ['', [ Validators.required, Validators.minLength(3), Validators.maxLength(20), Validators.pattern("^[a-zA-ZáéíóúÁÉÍÓÚñÑ]+$") ] ],
      clave: ['', [ Validators.required, Validators.minLength(8), Validators.maxLength(20), Validators.pattern("^[a-zA-Z0-9_*+=&%]+$") ] ],

      // Datos de Ubicacion y Contacto
      pais: ['' , Validators.required],
      ciudad: ['' , Validators.required],
      tmovil: ['' , [Validators.required, Validators.minLength(10), Validators.maxLength(13), Validators.pattern("^[0-9]+$")]],
      codigo: ['+'],

      // Datos de Cuenta
      correo: ['' , [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(70),
        Validators.pattern("^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+@[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*$")
      ]],
      // Datos de Profesion
      profesion: ['' , Validators.required],
      recaptchaReactive: ['', Validators.required]
    });

    /**
     * Cargar los Paises
     */
    this._paises.list().subscribe( ({data}) => {
      this.listPaises = data as Pais[];
      this.filteredPaises = this.perfilForm.get('pais')!.valueChanges.pipe(
        startWith(''),
        map(value => (typeof value === 'string' ? value : value.pais)),
        map(pais => (pais ? this._filterPais(pais) : this.listPaises.slice())),
      );
    });

    /**
     * Cargar las Profesiones
     */
    this._profesiones.list().subscribe( ({data}) => {
      this.listProfesiones = data as Profesion[];
      this.filteredProfesiones = this.perfilForm.get('profesion')!.valueChanges.pipe(
        startWith(''),
        map(value => (typeof value === 'string' ? value : value.profesion)),
        map(profesion => (profesion ? this._filterProfesiones(profesion) : this.listProfesiones.slice())),
      );
    });

  }


  searchEmail(_event: KeyboardEvent) {
    return ;
  }

  /**
   * Metodo para enviar los datos de registro al servicio para agregar el usuario
   */
  add() {
    if (this.perfilForm.valid) {
      this.openSnackBar(['Datos Completos'], 'snack-bar-done');
      this._usuario.add(this.perfilForm.value)
      .subscribe(
        data => {
          if (data.success) {
            this._dialog.close();
            this._router.navigate(['dashboard/usuarios/payment-pending']);
            safeLocalStorage.setItem('subscribe', JSON.stringify(this.data.session));
            console.log('Register Correctamente');
          } else {
            this.openSnackBar(data.message, 'snack-bar-error');
          }
        },
        error => {
          console.log(error);
        }
      );
    } else {
      const errors = calculateErrors(this.perfilForm, this.fields);
      let message = errors.map(error => error.message);
      if (message.length > 4) {
        message = ['Hay Muchos Campos <strong>Vacios o Invalidos</strong>'];
      }

      this.openSnackBar(message, 'snack-bar-error');

    }
  }

  openSnackBar(message: string[] | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

  getErrorMessage() {
    if (this.loginForm.controls.email.hasError('required')) {
      return 'You must enter a value';
    }

    return this.loginForm.controls.email.hasError('email') ? 'Not a valid email' : '';
  }

  loadCiudades(idpais: number) {
    console.log('loadciudades');
    this._ciudades.list(idpais).subscribe( (data: RestApi) => {

      this.listCiudades = data.data as Mundo;
      this.filteredCiudades = this.perfilForm.get('ciudad')!.valueChanges.pipe(
        startWith(''),
        map(value => (typeof value === 'string' ? value : value.ciudad)),
        map(ciudad => (ciudad ? this._filterCiudad(ciudad) : (this.listCiudades.ciudades.length > 0 ? this.listCiudades.ciudades.slice() : []))),
      );
      console.log('Ciudades Cargadas In: ',this.listCiudades);
    });
    console.log('Ciudades Cargadas Out: ',this.listCiudades);

  }

  private _filterPais(filtroPais: string): Pais[] {
    const filterValue = filtroPais.toLowerCase();
    return this.listPaises.filter(option => option.pais.toLowerCase().includes(filterValue));
  }

  private _filterCiudad(filtroCiudades: string): Ciudad[] {
    console.log('filter:', filtroCiudades);
    const filterValue = filtroCiudades.toLowerCase();
      return this.listCiudades.ciudades.filter((option: { ciudad: string }) => option.ciudad.toLowerCase().includes(filterValue));
  }

  private _filterProfesiones(filtroProfesiones: string): Profesion[] {
    const filterValue = filtroProfesiones.toLowerCase();
    return this.listProfesiones.filter(option => option.profesion.toLowerCase().includes(filterValue));
  }


  reloadCiudades(pais: Pais) {
    this.perfilForm.get('ciudad')!.setValue({});
    this.cphone ='+' + pais.cphone;
    this.perfilForm.get('codigo')!.setValue(this.cphone);
    if (typeof pais.id !== 'undefined') {
      console.log('pais definidi, se cargaran las ciudades', pais.id);

      this.loadCiudades(pais.id);
    }
  }

  keyEnter(event: KeyboardEvent) {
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

  displayFnPais(pais: Pais): string {
    return pais && pais.pais ? pais.pais : '';
  }

  displayFnCiudades(ciudad: Ciudad): string {
    return ciudad && ciudad.ciudad ? ciudad.ciudad : '';
  }

  displayFnProfesiones(profesion: Profesion): string {
    return profesion && profesion.profesion ? profesion.profesion : '';
  }
}
