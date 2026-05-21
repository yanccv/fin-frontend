import { ChangeDetectorRef, Component, OnInit, Inject } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
//  Componentes
import { SnackBarComponent } from './../../common/snack-bar/snack-bar.component';

//  Interfaces
import { Formacion } from './../../../interfaces/perfil-profesional/perfil-profesional';

//  Servicios
import { UsuariosService } from '@servicios/usuarios.service';

//  Utilidades
import { calculateErrors } from './../../../utils/get-error-validators';

@Component({
  selector: 'app-formacion',
  templateUrl: './formacion.component.html',
  styleUrls: ['./formacion.component.scss']
})
export class FormacionComponent implements OnInit {

  public formacionForm!: UntypedFormGroup;



  public fields: Array<Object> = [
    {field:'id', alias:'Identificador'},
    {field:'iniperiodo', alias:'Fecha de Ingreso', message: 'Formato Valido MM/AAAA'},
    {field:'finperiodo', alias:'Fecha de Egreso', message: 'Formato Valido MM/AAAA'},
    {field:'idusuario', alias:'Usuario'},
    {field:'orden', alias:'Orden'},
    {field:'tipo', alias:'Tipo'},
    {field:'titulo' , alias:'Titulo' },
    {field:'institucion' , alias:'Instituacion Academica' },
    {field:'estatus' , alias:'Estatus' },
  ];


  constructor(
    private cd: ChangeDetectorRef,
    private formBuilder: UntypedFormBuilder,
    public _dialog: MatDialogRef<FormacionComponent>,
    private _usuariosService: UsuariosService,
    // private _snackBar: SnackBarComponent,
    private _snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: Formacion
  ) {

  }

  ngOnInit(): void {
    console.log('Formacion data',this.data);

    this.formacionForm = this.formBuilder.group({
      id: [(typeof this.data.id == 'undefined' ? '' : this.data.id)],
      iniperiodo: [typeof this.data.iniperiodo == 'undefined' ? '' : this.data.iniperiodo, [Validators.required, Validators.pattern("^([0]?[0-9]|[1][1-2])\/([0-9]{4})$")]],
      finperiodo: [typeof this.data.finperiodo == 'undefined' ? '' : this.data.finperiodo, []],
      idusuario: typeof this.data.idusuario == 'undefined' ? '' : this.data.idusuario,
      institucion: [typeof this.data.institucion == 'undefined' ? '' : this.data.institucion, Validators.required ],
      titulo: [typeof this.data.titulo == 'undefined' ? '' : this.data.titulo, Validators.required ],
      tipo: [typeof this.data.tipo == 'undefined' ? '' : this.data.tipo, Validators.required ],
      orden: typeof this.data.orden == 'undefined' ? '' : this.data.orden,
      estatus: typeof this.data.estatus == 'undefined' ? '' : this.data.estatus
    });
  }

  /**
   * Valida y envia la infomacion al servicio para ser guardada, se usa para agregar o editar
   */
  save() {
    console.log('Save', this.formacionForm.value);
    if (this.formacionForm.valid) {
      this._usuariosService.addFormacion(this.formacionForm.value).subscribe( (data) => {
        if (data.success) {
          this.openSnackBar(data.message, 'done');
          this._dialog.close(data.data);
        } else {
          this.openSnackBar(data.message, 'error');
        }
      })
    } else {
      let errors = calculateErrors(this.formacionForm, this.fields);
      let message:Array<Object> = errors.map(error => error.message);
      if (message.length > 4) {
        message = ['Hay Muchos Campos <strong>Vacios o Invalidos</strong>'];
      }
      this.openSnackBar(message, 'error');
    }
  }

  /**
   * Cierra la ventana modal
   */
  close() {
    this._dialog.close();
  }

  /**
   * muestra un mensage informativo a traves del componente snackBar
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
