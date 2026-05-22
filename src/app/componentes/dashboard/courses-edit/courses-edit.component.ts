import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { FormArray, FormBuilder, FormGroup} from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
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
  private formBuilder = inject(FormBuilder);
  private cd = inject(ChangeDetectorRef);
  _dialog = inject<MatDialogRef<CoursesEditComponent>>(MatDialogRef);
  private _sessionService = inject(SessionsService);
  private _snackBar = inject(MatSnackBar);
  data = inject<DetailsSession>(MAT_DIALOG_DATA);

  public pricesForm!: FormGroup;
  public panelOpenState = false;
  public publishSession!: MatTableDataSource<PublishSession>;

  get cursosList() {
    return this.pricesForm.get('Cursos') as FormArray;
  }

  addCourse(item: FormGroup) {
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

  openSnackBar(message: string[] | undefined, classcss: string) {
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
      this._sessionService.updatePrice(this.pricesForm.value)
      .subscribe(
        data => {
          if (data.success) {
            this._dialog.close();
            console.log('Información Actualizada Correctamente');
          } else {
            console.log('Fallo en la Actualizacion');

          }
        },
        error => {
          console.log(error);
        }
      );
    } else {
      console.log('Hay Errores en el Formulario');

    }
  }

  close() {
    this._dialog.close();
  }


}
