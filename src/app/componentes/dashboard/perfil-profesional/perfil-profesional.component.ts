import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

//  Componentes
import { DialogDeleteComponent } from '../../common/dialog-delete/dialog-delete.component';
import { ExperienciaComponent } from '../experiencia/experiencia.component';
import { FormacionComponent } from '../formacion/formacion.component';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
//  Interfaces
import { Formacion, ExperienciaLaboral } from './../../../interfaces/perfil-profesional/perfil-profesional';
//  Servicios
import { UsuariosService } from '@servicios/usuarios.service';
//  Utilidades
import { environment } from 'src/environments/environment';
import { safeLocalStorage } from '@utils/platform';
import { Aasesoria } from '@interfaces/aasesoria/aasesoria';
import { AasesoriaService } from '@servicios/aasesoria.service';
import { RestApi } from '@interfaces/common/rest-api';
import { Observable } from 'rxjs';
import { ResModal } from '@interfaces/res-modal/res-modal';

@Component({
  selector: 'app-perfil-profesional',
  templateUrl: './perfil-profesional.component.html',
  styleUrls: ['./perfil-profesional.component.scss']
})
export class PerfilProfesionalComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private _snackBar = inject(MatSnackBar);
  private _dialog = inject(MatDialog);
  private _usuariosService = inject(UsuariosService);
  private _aasesoriaService = inject(AasesoriaService);

  public pProfessionalForm!: FormGroup;
  public estudiosForm!: FormGroup;
  public experienciaForm!: FormGroup;
  public panelOpenState = false;

  private extImages: string[] = ['jpg', 'png', 'gif', 'jpeg'];
  public foto = new Image;
  public displayedEstudiosColumns: string[] = ['orden', 'titulo', 'tipo','institucion', 'iniperiodo', 'finperiodo', 'actionlg'];
  public displayedExperienciaColumns: string[] = ['orden','imagen', 'experiencia', 'empresa', 'iniperiodo', 'finperiodo', 'actionlgex'];

  public estudios : MatTableDataSource<Formacion> = new MatTableDataSource<Formacion>([]);
  public jobs : MatTableDataSource<ExperienciaLaboral> = new MatTableDataSource<ExperienciaLaboral>([]);
  public formacion: Formacion[] = [];
  public experiencia: ExperienciaLaboral[] = [];
  public editEstudios = false;
  public editJobs = false;
  public listAasesoria!: Aasesoria[];
  public listAasesoriaEnabled: Aasesoria[] = [];
  public filteredArea!: Observable < Aasesoria[] >;

  @ViewChild('sortFormacion') sortFormacion = new MatSort();
  @ViewChild('sortExperiencia') sortExperiencia = new MatSort();

  constructor() {
    const stored = safeLocalStorage.getItem('userInfo');
    const id = stored ? JSON.parse(stored).id : null;
    if (!id) return;
    this._usuariosService.searchPerfilProfesional(id).subscribe( (data) => {

      if (data.data.foto != '') {
        this.createUrlFotoPreview(data.data.foto);
      }
      this.estudios.data = this.formacion = data.data.formacion as Formacion[];
      this.sortFormacion.sort({ disableClear: true, id: 'orden', start: 'asc'});
      this.estudios.sort = this.sortFormacion;
      this.jobs.data = this.experiencia = data.data.experiencia as ExperienciaLaboral[];
      this.sortExperiencia.sort({ disableClear: true, id: 'orden', start: 'asc'});
      this.jobs.sort = this.sortExperiencia;
      this.listAasesoriaEnabled = data.data.areas || [];
    });
    this.createForm();
    this._aasesoriaService.list().subscribe((res) => {
      if (res.success === true) {
        this.listAasesoria = res.data.filter((Area: Aasesoria) => !this.listAasesoriaEnabled.find((e: Aasesoria) => e.id === Area.id)) as Aasesoria[];
      }
    })
  }

  ngOnInit(): void {}

  createForm() {
    this.pProfessionalForm = this.formBuilder.group({
      idusuario: (() => { const s = safeLocalStorage.getItem('userInfo'); return s ? JSON.parse(s).id : 0; })(),
      foto: [typeof this.foto.src == 'undefined' ? '' : this.createUrlImagePreview(this.foto.src), [Validators.required]],
      estudios: this.formacion,
      experiencia: this.experiencia,
      area: this.listAasesoriaEnabled
    });
  }

  tipo(idTipo: string): string {
    switch (idTipo) {
      case "E": return 'Pre Grado'; break;
      case "O": return 'Post Grado'; break;
    }
    return '';
  }

  /**
   *
   * @param img path de la imagen
   * @returns path completo con dominio hacia el backend
   */
  createUrlFotoPreview(img: string) {
    this.foto = new Image();
    this.foto.src = environment.backendApiUrl + img;
    this.foto.width = 150;
    this.foto.height = 150;
    return img;
  }

  /**
   * Se debe Crear el Objeto FormData Para Poder Enviar Archivos en el mismo Formulario
   * @returns Formulario Valido para enviar Archivos y Campos de un Formulario
   */
  private createFormData() : FormData {
    const uploadData = new FormData();
    for (const input_name in this.pProfessionalForm.controls) {
      if (input_name == 'foto' && typeof this.pProfessionalForm.controls[input_name].value == 'object') {
        if (typeof this.pProfessionalForm.controls[input_name].value.name  !== 'undefined') {
          uploadData.append(input_name,  this.pProfessionalForm.controls[input_name].value, this.pProfessionalForm.controls[input_name].value.name);
        }
      } else {
        uploadData.append(
          input_name,
          (
            input_name === 'idusuario' ?
            this.pProfessionalForm.controls[input_name].value :
            JSON.stringify(this.pProfessionalForm.controls[input_name].value)
          )
        );
      }
    }
    return uploadData;
  }

  save() {
    this.pProfessionalForm.get('estudios')!.setValue(this.formacion);
    this.pProfessionalForm.get('experiencia')!.setValue(this.experiencia);
    this.pProfessionalForm.get('area')!.setValue(this.listAasesoriaEnabled);
     if (this.pProfessionalForm.valid) {
      this._usuariosService.savePerfilProfesional(this.createFormData()).subscribe( (data: RestApi) => {
        if (data.success) {
          const d = data.data as {foto?: string};
          if (d?.foto) {
            const stored = safeLocalStorage.getItem('userInfo');
            if (stored) {
              const userInfo = JSON.parse(stored);
              userInfo.foto = d.foto;
              safeLocalStorage.setItem('userInfo', JSON.stringify(userInfo));
            }
            this.createUrlFotoPreview(d.foto);
            this._usuariosService.updatePhoto(d.foto);
          }
          this.editEstudios = this.editJobs = false;
          this.openSnackBar(data.message, 'snack-bar-done');
        } else {
          this.openSnackBar(data.message, 'snack-bar-error');
        }
       })
     } else {
      this.openSnackBar(['Formulario Invalido'], 'snack-bar-error');
     }
  }

  /**
   * function para agregar una nueva fila a la tabla de formacion, abre en un dialog para recopilar la informacion
   */
  addFormacion() {
    const dialogRef = this._dialog.open(FormacionComponent, {
      width: '750px',
      data: { idusuario: (() => { const s = safeLocalStorage.getItem('userInfo'); return s ? JSON.parse(s).id : 0; })(), orden: this.formacion.length + 1, estatus: 1} as Formacion
    });
    dialogRef.afterClosed().subscribe((res: Formacion) => {
      if (res) {
        this.formacion = [...this.formacion, res];
        this.estudios.data = this.formacion;
      }
    });
  }


  /**
   * funcion para editar una fila, llama a un dialog donde se editara
   * @param item fila con la informacion completa
   */
  editFormacion(item: Formacion) {
    const dialogRef = this._dialog.open(FormacionComponent, {
      width: '750px',
      data: item as Formacion
    });
    dialogRef.afterClosed().subscribe((res: Formacion) => {
      if (res) {
        const idx = this.formacion.findIndex(f => f.id === item.id);
        if (idx >= 0) {
          this.formacion[idx] = res;
        } else {
          this.formacion = [...this.formacion, res];
        }
        this.estudios.data = this.formacion;
      }
    });
  }

  /**
   * function para remover un fila de la tabla
   * @param item fila a eliminar
   */
  removeFormacion(item: Formacion) {
    const dialogRef = this._dialog.open(DialogDeleteComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res !== 'undefined' && res === true) {
        this._usuariosService.deleteFormacion(item.id).subscribe( (res: RestApi) => {
          if (res.success) {
            this.formacion = this.formacion.filter(f => f.id !== item.id);
            this.estudios.data = this.formacion;
            this.openSnackBar(res.message, 'snack-bar-done');
          } else {
            this.openSnackBar(res.message, 'snack-bar-error');
          }
        })
      }
    });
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
   * funcion para ordenar los items de la tabla
   * @param item Objeto de la fila completa
   * @param newOrden movimiento a realizar [1 -1 +1 .length]
   */
  ordenarFormacion<T extends { orden: number }>(tableIn: T[], item: T, newOrden: string, tableName: string) {
    const iObject = tableIn.findIndex((obj => obj.orden == item.orden));
    if (newOrden == '1') {
      tableIn[iObject].orden = 1
      for (let i = 0; i < iObject; i++) {
        tableIn[i].orden = Number(tableIn[i].orden) + 1;
      }
    } else if (newOrden == '-1') {
      tableIn[iObject - 1].orden = Number(tableIn[iObject - 1].orden) + 1;
      tableIn[iObject].orden = Number(item.orden) - 1
    } else if (newOrden == '+1') {
      tableIn[iObject + 1].orden = Number(tableIn[iObject + 1].orden) - 1;
      tableIn[iObject].orden = Number(item.orden) + 1
    } else {
      for (let i = (iObject + 1); i < tableIn.length; i++) {
        tableIn[i].orden = Number(tableIn[i].orden) - 1;
      }
      tableIn[iObject].orden = tableIn.length;
    }
    if (tableName == 'formacion') {
      this.formacion = tableIn as unknown as Formacion[];
      this.formacion = this.formacion.sort((a, b) => {
        return a.orden > b.orden ? 1 : -1;
      });

    } else {
      this.experiencia = tableIn as unknown as ExperienciaLaboral[];
      this.experiencia = this.experiencia.sort((a, b) => {
        return a.orden > b.orden ? 1 : -1;
      });
    }
  }


  ordenar(item: Formacion, newOrden: string) {
    this.editEstudios = true;
    const iObject = this.formacion.findIndex ( ( obj => obj. orden == item.orden ) ) ;
    if (newOrden == '1') {
      this.formacion[iObject].orden = 1
      for (let i = 0; i < iObject; i++) {
        this.formacion[i].orden = Number(this.formacion[i].orden) + 1;
      }
    } else if (newOrden == '-1') {
      this.formacion[iObject - 1].orden = Number(this.formacion[iObject - 1].orden) + 1;
      this.formacion[iObject].orden = Number(item.orden) - 1
    } else if (newOrden == '+1') {
      this.formacion[iObject + 1].orden = Number(this.formacion[iObject + 1].orden) - 1;
      this.formacion[iObject].orden = Number(item.orden) + 1
    } else {
      for (let i = (iObject +1); i < this.formacion.length; i++) {
        this.formacion[i].orden = Number(this.formacion[i].orden) - 1;
      }
      this.formacion[iObject].orden =  this.formacion.length;
    }
    this.formacion = this.formacion.sort((a, b) => {
      return a.orden > b.orden ? 1 : -1;
    });
    this.estudios.sort = this.sortFormacion;
    this.estudios.sortData(this.formacion, this.sortFormacion);
  }

  /**
   * function para agregar una nueva fila a la tabla de experiencia, abre en un dialog para recopilar la informacion
   */
  addExperiencia() {
    const dialogRef = this._dialog.open(ExperienciaComponent, {
      width: '750px',
      data: { idusuario: (() => { const s = safeLocalStorage.getItem('userInfo'); return s ? JSON.parse(s).id : 0; })(), orden: this.experiencia.length + 1, estatus: 1} as ExperienciaLaboral
    });
    dialogRef.afterClosed().subscribe((res: ResModal) => {
      if (res?.estatus && res.data?.length) {
        this.experiencia = [...this.experiencia, ...(res.data as ExperienciaLaboral[])];
        this.jobs.data = this.experiencia;
      }
    });
  }

  /**
   * Abre en un modal para editar la experiencia profesional
   * @param item
   */
  editExperiencia(item: ExperienciaLaboral) {
    const dialogRef = this._dialog.open(ExperienciaComponent, {
      width: '750px',
      data: item as ExperienciaLaboral
    });
    dialogRef.afterClosed().subscribe((res: ExperienciaLaboral) => {
      if (res) {
        const idx = this.experiencia.findIndex(e => e.id === item.id);
        if (idx >= 0) {
          this.experiencia[idx] = res;
        }
        this.jobs.data = this.experiencia;
      }
    });
  }

  /**
   *
   * @param item Elimina la experiencia profesional del listado
   */
  removeExperiencia(item:ExperienciaLaboral) {
    const dialogRef = this._dialog.open(DialogDeleteComponent, {
      width: '350px',
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res !== 'undefined' && res === true) {
        this._usuariosService.deleteExperiencia(item.id).subscribe( (res: RestApi) => {
          if (res.success) {
            this.experiencia = this.experiencia.filter(e => e.id !== item.id);
            this.jobs.data = this.experiencia;
            this.openSnackBar(res.message, 'snack-bar-done');
          } else {
            this.openSnackBar(res.message, 'snack-bar-error');
          }
        })
      }
    });
  }

  /**
   * funcion para ordenar los items de la tabla
   * @param item Objeto de la fila completa
   * @param newOrden movimiento a realizar [1 -1 +1 .length]
   */
  ordenarExperiencia(item: ExperienciaLaboral, newOrden:string|number) {
    this.editJobs = true;
    const iObject = this.experiencia.findIndex ( ( obj => obj. orden == item.orden ) ) ;
    if (newOrden == '1') {
      this.experiencia[iObject].orden = 1
      for (let i = 0; i < iObject; i++) {
        this.experiencia[i].orden = Number(this.experiencia[i].orden) + 1;
      }
    } else if (newOrden == '-1') {
      this.experiencia[iObject - 1].orden = Number(this.experiencia[iObject - 1].orden) + 1;
      this.experiencia[iObject].orden = Number(item.orden) - 1
    } else if (newOrden == '+1') {
      this.experiencia[iObject + 1].orden = Number(this.experiencia[iObject + 1].orden) - 1;
      this.experiencia[iObject].orden = Number(item.orden) + 1
    } else {
      for (let i = (iObject +1); i < this.experiencia.length; i++) {
        this.experiencia[i].orden = Number(this.experiencia[i].orden) - 1;
      }
      this.experiencia[iObject].orden =  this.experiencia.length;
    }

    this.experiencia = this.experiencia.sort((a, b) => {
      return a.orden > b.orden ? 1 : -1;
    });
    this.jobs.sort = this.sortExperiencia;
    this.jobs.sortData(this.experiencia, this.sortExperiencia);
  }


  /**
   * Crea el Path para las vista previas de las experiencias profesionales
   * @param img
   * @returns
   */
  createUrlImagePreview(img: string) {
    if (typeof img == 'string') {
      if (this.isInArray(this.extImages, img.split('.').pop()!)) {
        return environment.backendApiUrl + img.replace('file.', 'filePreview.');
      } else {
        return environment.backendApiUrl + environment.backendPathUtils + img.split('.').pop() +'.svg'
      }
    }
    return '';
  }

  /**
   *
   * @param img path de la imagen
   * @returns path completo con dominio hacia el backend
   */
  urlFile(pathFile:string) {
    return environment.backendApiUrl + pathFile;
  }

  /**
   * Funcion para seleccionar el archivo del la experiencia profesional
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
              this.foto.width = 150;
              this.foto.height = Math.round(this.foto.height * (pw/100) as number);
            } else {
              const ph = (150*100)/this.foto.height;
              this.foto.height = 150;
              this.foto.width = Math.round(this.foto.width * (ph/100) as number);
            }
          };
        }
        this.pProfessionalForm.controls["foto"].setValue(file);
      } else {
        this.openSnackBar(['Imagen Invalida, Solo se aceptan las siguientes extensiones ['+ this.extImages.join(',')+']'], 'snack-bar-error');
      }
    }
  }

  displayFnArea(area : Aasesoria): string {
    return area && area.area ? area.area : '';
  }

  activateArea(area: Aasesoria) {
    this.listAasesoriaEnabled.push(area);
    this.listAasesoria = this.listAasesoria.filter(itemPerfil => itemPerfil.id !== area.id)
    console.log('activaArea', area);

  }

  desactivateArea(area: Aasesoria) {
    this.listAasesoria.push(area);
    this.listAasesoriaEnabled = this.listAasesoriaEnabled.filter(itemPerfil => itemPerfil.id !== area.id)
    console.log('desactivaArea', area);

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
