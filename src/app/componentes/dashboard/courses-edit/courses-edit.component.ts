import { Component, OnInit, Inject, ChangeDetectorRef } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, FormControl, UntypedFormGroup, NgForm, Validators} from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CustonValidator } from '../../../utils/custon-validators';
import { calculateErrors } from 'src/app/utils/get-error-validators';
// import { SessionsService } from 'src/app/services/sessions.service';
import { DetailsSession } from 'src/app/interfaces/session/details-session';
import { MatTableDataSource } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';

import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { PublishSession } from 'src/app/interfaces/session/publish-session';
import { SessionsService } from '@servicios/sessions.service';




@Component({
  selector: 'app-edit-courses',
  templateUrl: './courses-edit.component.html',
  styleUrls: ['./courses-edit.component.scss']
})
export class CoursesEditComponent implements OnInit {
  public pricesForm!: UntypedFormGroup;
  public panelOpenState = false;
  public publishSession!: MatTableDataSource<PublishSession>;
  constructor(
    private formBuilder: UntypedFormBuilder,
    private cd: ChangeDetectorRef,
    public _dialog: MatDialogRef<CoursesEditComponent>,
    private _sessionService: SessionsService,
    private _snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: DetailsSession
  ) {
  }

  get cursosList() {
    return this.pricesForm.get('Cursos') as UntypedFormArray;
  }

  addCourse(item: any) {
    this.cursosList.push(item);
  }


  ngOnInit(): void {
    this.pricesForm = this.formBuilder.group({
      idSession: this.data['session'].id,
      sessionName: this.data['session'].name,
      Cursos: this.formBuilder.array([])
    });
    this.loadCourses();
    console.log(this.pricesForm.controls['Cursos']);

    // pricesForm.controls['cursos'].controls
  }

  loadCourses() {
    Object.values(this.data['courses']).forEach(val => {
      this.cursosList.push(
        this.formBuilder.group({
          id: val['id'],
          titulo: val['title'],
          costo: val['costo']
        })
      );
    });
  }

  openSnackBar(message: Array<Object>, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

  save() {
    if (this.pricesForm.valid) {
      this._sessionService.updatePrice(this.pricesForm.value)
      .subscribe(
        data => {
          if (data.success) {
            this.openSnackBar(data.message, 'snack-bar-done');
            this._dialog.close();
            console.log('Información Actualizada Correctamente');
          } else {
            this.openSnackBar(data.message, 'snack-bar-error');
            console.log('Fallo en la Actualizacion');
          }
        },
        error => {
          console.log(error);
        }
      );
    } else {
      this.openSnackBar(['Indique los Precios'], 'snack-bar-error');
      console.log('Hay Errores en el Formulario');
    }

  }

  add() {
    if (this.pricesForm.valid) {
      // this.openSnackBar('Datos Completos', 'done');
      this._sessionService.updatePrice(this.pricesForm.value)
      .subscribe(
        data => {
          if (data.success) {
            this._dialog.close();
            console.log('Información Actualizada Correctamente');
          } else {
            console.log('Fallo en la Actualizacion');

            // this.openSnackBar(data.message, 'error');
          }
        },
        error => {
          console.log(error);
        }
      );
    } else {
      console.log('Hay Errores en el Formulario');

      // let errors = calculateErrors(this.pricesForm, this.fields);
      // let message:Array<Object> = errors.map(error => error.message);
      // if (message.length > 4) {
      //   message = ['Hay Muchos Campos <strong>Vacios o Invalidos</strong>'];
      // }

      // this.openSnackBar(message, 'error');

    }
  }

  close() {
    this._dialog.close();
  }


}
