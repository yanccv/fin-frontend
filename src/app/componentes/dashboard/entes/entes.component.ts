import { Component, OnInit } from '@angular/core';
import { EmailValidator, FormArray, UntypedFormBuilder, FormControl, UntypedFormGroup, Validators} from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

// import { CustonValidator } from './../../../utils/custon-validators';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { Pais } from './../../../interfaces/pais/pais';
import { Observable } from 'rxjs';
import { map, startWith} from 'rxjs/operators';
import { Ente } from './../../../interfaces/ente/ente';
import { PaisesService } from '@servicios/paises.service';
// import { inArray } from 'highcharts';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { EntesService } from '@servicios/entes.service';
@Component({
  selector: 'app-entes',
  templateUrl: './entes.component.html',
  styleUrls: ['./entes.component.scss']
})
export class EntesComponent implements OnInit {

  public enteForm!: UntypedFormGroup;
  public hide = true;
  public listPaises!: Pais[];
  public filteredPaises!: Observable<Pais[]>;
  public enteInfo!: Ente;
  private extImages: string[] = ['jpg', 'png', 'gif'];
  private extDecreto: string[] = ['pdf'];
  public cphone: string = '+';

  public fields: Array<Object> = [
    {field:'id', alias:'Documento de Identidad'},
    {field:'rif', alias:'DNI'},
    {field:'nombre', alias:'Nombre o Razon Social'},
    {field:'siglas', alias:'Siglas'},
    {field:'tipo', alias:'Tipo'},
    {field:'idPais' , alias:'Pais' },
    {field:'telefono' , alias:'Telefono de Contacto' },
    {field:'direccion' , alias:'Direccion' },
    {field:'logo', alias:'Logo'},
    {field:'decreto', alias:'Documento Legal'},
    {field:'codigo', alias:'Documento Legal'},
  ];


  constructor(
    private formBuilder: UntypedFormBuilder,
    private _snackBar: MatSnackBar,
    // private _router: Router,
    private _paises: PaisesService,
    private _entesService: EntesService
  ) { }

  ngOnInit(): void {
    this.enteForm = this.formBuilder.group({
      // Datos Personales
      id: [''],
      nombre: ['Universidad Pedagogica', [Validators.required, Validators.minLength(3)] ],
      siglas: ['UPEL', [Validators.required,Validators.pattern("^[a-zA-Z0-9]{2,20}$")]],
      logo: ['', [Validators.required]],
      tipo: ['U', [Validators.required]],
      rif: ['V-16408535-2', [Validators.required,Validators.pattern("^[a-zA-Z0-9\-]{7,20}$")]],
      decreto: ['', [Validators.required]],
      direccion: ['Las Vegas de Tariba', [Validators.required,Validators.minLength(6)]],
      telefono: ['4121602839', [Validators.required,Validators.pattern("^[0-9\-]{7,20}$")]],
      idPais: ['', Validators.required],
      codigo: ['+']
    });

    this._paises.list().subscribe( ({data}) => {
      this.listPaises = <Pais[]> data;
      console.log('cargo la data de paises');
        this.filteredPaises = this.enteForm.get('idPais')!.valueChanges.pipe(
          startWith(''),
          map(value => (typeof value === 'string' ? value : value.pais)),
          map(pais => (pais ? this._filterPais(pais) : this.listPaises.slice())),
        );

    });
  }

  /**
   * Funcion para seleccionar la imagen del logo
   * @param event
   */
  onFileChange(event: any) {
    if(event.target.files && event.target.files.length) {
      const file = event.target.files[0];
      if (this.isInArray(this.extImages, file.name.split('.').pop())) {
        this.enteForm.controls["logo"].setValue(file);
      } else {
        this.openSnackBar(['Imagen Invalida, Solo se aceptan las siguientes extensiones ['+ this.extImages.join(',')+']'], 'error');
      }
    }
  }

  /**
  * Funcion para seleccionar el documento del decreto
  * @param event
  */
  onDecretoChange(event: any) {
    if(event.target.files && event.target.files.length) {
      const file = event.target.files[0];
      if (this.isInArray(this.extDecreto, file.name.split('.').pop())) {
        this.enteForm.controls["decreto"].setValue(file);
      } else {
        this.openSnackBar(['Documento Invalido, Solo se aceptan las siguientes extensiones ['+ this.extDecreto.join(',')+']'], 'snack-bar-error');
      }
    }
  }

  /**
   * comprueba si la extension del archivo esta entre las permitidas
   * @param arrayExt Extensiones Permitidas
   * @param ext string de la extension a validar
   * @returns true | false
   */
  isInArray(arrayExt: string[], ext: string) {
    return arrayExt.indexOf(ext.toLowerCase()) > -1;
  }

  /**
   * Invoca la creacion del FormData y al Servicio para el guardado de la informacion
   */
  save() {
    if (!this.enteForm.valid) {
      let errors = calculateErrors(this.enteForm, this.fields);
      let message:Array<Object> = errors.map(error => error.message);
      if (message.length > 4) {
        message = ['Hay Muchos Campos <strong>Vacios o Invalidos</strong>'];
      }
      this.openSnackBar(message, 'snack-bar-error');
    } else {
      this._entesService.add(this.createFormData()).subscribe( (data) => {
        if (data.success) {
          console.log('Bien', data);
        } else {
          this.openSnackBar([data.message], 'error');
          console.log('Mal', data);
        }
      })
    }
    // console.log(this.enteForm.value);

  }


  reloadCiudades(pais: Pais) {
    console.log(pais);

    this.cphone ='+' + pais.cphone;
    this.enteForm.get('codigo')!.setValue(this.cphone);
  }

  keyEnter(event: any) {
    if (typeof this.enteForm.get('idPais')!.value === 'object') {
      if (event.keyCode === 13) {
        this.reloadCiudades(this.enteForm.get('idPais')!.value);
      }
    }
  }

  displayFnPais(pais: Pais): string {
    return pais && pais.pais ? pais.pais : '';
  }

  private _filterPais(filtroPais: string): Pais[] {
    console.log('filter:', filtroPais);
    const filterValue = filtroPais.toLowerCase();
    return this.listPaises.filter(option => option.pais.toLowerCase().includes(filterValue));
  }

  /**
   * Se debe Crear el Objeto FormData Para Poder Enviar Archivos en el mismo Formulario
   * @returns Formulario Valido para enviar Archivos y Campos de un Formulario
   */
  private createFormData() : FormData {
    const uploadData = new FormData();
    for (let input_name in this.enteForm.controls) {

      if (input_name == 'logo') {
        if (typeof this.enteForm.controls[input_name].value.name  !== 'undefined') {
          uploadData.append(input_name,  this.enteForm.controls[input_name].value, input_name);
        }
      } else if (input_name == 'decreto') {
        if (typeof this.enteForm.controls[input_name].value.name  !== 'undefined') {
          uploadData.append(input_name, this.enteForm.controls[input_name].value, input_name);
        }
      } else {
        uploadData.append(
          input_name,
          (
            input_name == 'idPais' && typeof this.enteForm.controls[input_name].value.id !== 'undefined' ? JSON.stringify(this.enteForm.controls[input_name].value) : this.enteForm.controls[input_name].value));
      }
    }
    return uploadData;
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
}
