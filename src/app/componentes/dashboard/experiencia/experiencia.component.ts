import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

//  Componentes
import { SnackBarComponent } from './../../common/snack-bar/snack-bar.component';

//  Interfaces
import { ExperienciaLaboral } from './../../../interfaces/perfil-profesional/perfil-profesional';

//  Servicios
import { UsuariosService } from '@servicios/usuarios.service';

//  Utilidades
import { calculateErrors } from './../../../utils/get-error-validators';
import { environment } from './../../../..//environments/environment';
import { ResModal } from '@interfaces/res-modal/res-modal';
import { RestApi } from '@interfaces/common/rest-api';

@Component({
  selector: 'app-experiencia',
  templateUrl: './experiencia.component.html',
  styleUrls: ['./experiencia.component.scss']
})
export class ExperienciaComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  _dialog = inject<MatDialogRef<ExperienciaComponent>>(MatDialogRef);
  private _usuariosService = inject(UsuariosService);
  private _snackBar = inject(MatSnackBar);
  data = inject<ExperienciaLaboral>(MAT_DIALOG_DATA);


  public experienciaForm!: FormGroup;
  public foto = new Image;
  private extImages: string[] = ['jpg', 'png', 'gif', 'jpeg'];
  private extDocs: string[] = ['pdf'];
  public dataFull: ExperienciaLaboral[] = [];
  public icon = '';
  public infoOpen: ResModal = { estatus: false, data: [] };


  public fields: object[] = [
    {field:'id', alias:'Identificador'},
    {field:'iniperiodo', alias:'Fecha de Ingreso', message: 'Formato Valido MM/AAAA'},
    {field:'finperiodo', alias:'Fecha de Egreso', message: 'Formato Valido MM/AAAA'},
    {field:'idusuario', alias:'Usuario'},
    {field:'imagen', alias:'Imagen'},
    {field:'orden', alias:'Orden'},
    {field:'experiencia' , alias:'Experiencia' },
    {field:'empresa' , alias:'Empresa' },
    {field:'ubicacion' , alias:'Direccion de la Empresa' },
    {field:'estatus' , alias:'Estatus' },
  ];

  ngOnInit(): void {
    this.experienciaForm = this.formBuilder.group({
      id: [(typeof this.data.id == 'undefined' ? '' : this.data.id)],
      iniperiodo: [typeof this.data.iniperiodo == 'undefined' ? '' : this.data.iniperiodo, [Validators.required, Validators.pattern("^([0]?[0-9]|[1][0-2])/([0-9]{4})$")]],
      finperiodo: [typeof this.data.finperiodo == 'undefined' ? '' : this.data.finperiodo, [Validators.pattern("^([0]?[0-9]|[1][0-2])/([0-9]{4})$")]],
      idusuario: typeof this.data.idusuario == 'undefined' ? '' : this.data.idusuario,
      imagen: typeof this.data.imagen == 'undefined' ? '' : this.createUrlImagePreview(this.data.imagen),
      experiencia: [typeof this.data.experiencia == 'undefined' ? '' : this.data.experiencia, Validators.required ],
      empresa: [typeof this.data.empresa == 'undefined' ? '' : this.data.empresa, Validators.required ],
      ubicacion: [typeof this.data.ubicacion == 'undefined' ? '' : this.data.ubicacion, Validators.required ],
      orden: typeof this.data.orden == 'undefined' ? '' : this.data.orden,
      estatus: typeof this.data.estatus == 'undefined' ? '' : this.data.estatus
    });
  }

  /**
   *
   * @param img path de la imagen
   * @returns path completo con dominio hacia el backend
   */
  createUrlImagePreview(img: string | null) {
    this.foto = new Image();
    if (img === null) {
        return undefined;
    }
    this.foto.src = environment.backendApiUrl + img.replace('foto.', 'fotoPreview.');
    return img;
  }

  /**
   * Funcion para seleccionar la imagen del logo
   * @param event
   */
  onFotoChange(event: Event) {
    const target = event.target as HTMLInputElement;
    if(target.files?.length) {
      const file = target.files[0];
      const ext = file.name.split('.').pop() ?? '';
      if (this.isInArray(this.extImages, ext)) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (e: ProgressEvent<FileReader>) => {
          this.foto.src = e.target?.result as string;
          this.foto.onload = () => {
            if (this.foto.width > this.foto.height) {
              const pw = (150*100)/this.foto.width;
              this.foto.width = Math.round(this.foto.width * (pw/100) as number);
              this.foto.height = Math.round(this.foto.height * (pw/100) as number);
            } else {
              const ph = (150*100)/this.foto.height;
              this.foto.height = Math.round(this.foto.height * (ph/100) as number);
              this.foto.width = Math.round(this.foto.width * (ph/100) as number);
            }
            console.log('Dimensions: ' + this.foto.width + 'x' + this.foto.height);
          };
        }
        this.experienciaForm.controls["imagen"].setValue(file);
      } else if (this.isInArray(this.extDocs, ext)) {
        this.experienciaForm.controls["imagen"].setValue(file);
        console.log('es un archivo pdf');
        this.icon = 'picture_as_pdf';
      } else {
        this.openSnackBar(['Imagen Invalida, Solo se aceptan las siguientes extensiones ['+ this.extImages.join(',') + ',' + this.extDocs.join(',') +']'], 'snack-bar-error');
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
   * valida, y envia al servicio la informacion del formulario, se usa para agregar y modificar
   */
  save() {
    if (this.experienciaForm.valid) {
      this._usuariosService.addExperiencias(this.createFormData()).subscribe( (res: RestApi) => {
        if (res.success) {
          if (this.experienciaForm.get('id')!.value != '') {
            this._dialog.close(res.data);
          } else {
            this.infoOpen.estatus = true;
            this.infoOpen.data = [res.data];
            this.openSnackBar(res.message, 'snack-bar-done');
            this.icon = '';
            this.dataFull = res.data as ExperienciaLaboral[];
            const idusuario = this.experienciaForm.get('idusuario')!.value;
            const orden =  this.experienciaForm.get('orden')!.value + 1;

            this.experienciaForm.reset();
            this.experienciaForm.get('id')!.setValue('');
            this.experienciaForm.get('idusuario')!.setValue(idusuario);
            this.experienciaForm.get('orden')!.setValue(orden);
            this.experienciaForm.get('estatus')!.setValue(1);
            console.log('infoOpen', this.infoOpen);
          }
        } else {
          this.openSnackBar(res.message, 'snack-bar-error');
        }
      })
    } else {
      const errors = calculateErrors(this.experienciaForm, this.fields);
      let message = errors.map(error => error.message);
      if (message.length > 4) {
        message = ['Hay Muchos Campos <strong>Vacios o Invalidos</strong>'];
      }
      this.openSnackBar(message, 'snack-bar-error');
    }
  }

  /**
   * Se debe Crear el Objeto FormData Para Poder Enviar Archivos en el mismo Formulario
   * @returns Formulario Valido para enviar Archivos y Campos de un Formulario
   */
  private createFormData() : FormData {
    const uploadData = new FormData();
    for (const input_name in this.experienciaForm.controls) {

      if (input_name == 'imagen' && typeof this.experienciaForm.controls[input_name].value == 'object') {
        console.log('typeof imagen:',typeof this.experienciaForm.controls[input_name].value, ' value.name', this.experienciaForm.controls[input_name].value);
        if (this.experienciaForm.controls[input_name].value !== null && typeof this.experienciaForm.controls[input_name].value.name  !== 'undefined') {
          uploadData.append(input_name,  this.experienciaForm.controls[input_name].value, input_name);
        }
      } else {
        uploadData.append(
          input_name,
          (
            input_name == 'idPais' && typeof this.experienciaForm.controls[input_name].value.id !== 'undefined' ? JSON.stringify(this.experienciaForm.controls[input_name].value) : this.experienciaForm.controls[input_name].value));
      }
    }
    return uploadData;
  }

  /**
   * Cierra el modal y devuelve el resulset que devolvio
   */
  close() {
    this._dialog.close(this.infoOpen);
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

}
