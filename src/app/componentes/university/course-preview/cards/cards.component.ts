import { Component, input, OnInit, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogPreviewCourseComponent } from '../../dialog-preview-course/dialog-preview-course.component';
import { DialogRegisterComponent } from '../../dialog-register/dialog-register.component';
import { SessionsService } from '@services/sessions.service';
import { DetailsSession } from '@interfaces/session/details-session';
import { SessionCard } from '@interfaces/session/session-card';



@Component({
  selector: 'app-course-preview-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.scss']
})
export class CoursePreviewCardsComponent implements OnInit {
  private _sessionService = inject(SessionsService);
  _dialog = inject(MatDialog);

  image = input<string>('');
  costo = input<number>(0);
  moneda = input<string>('');
  sesion = input.required<SessionCard>();

  ngOnInit(): void {
    console.log('sesion in', this.sesion);

  }

  openDetails(idSession:number): void {
    this._sessionService.details(idSession).subscribe( ({data}) => {
      const dialogRef = this._dialog.open(DialogPreviewCourseComponent, {
        width: '750px',
        data: data as DetailsSession[]
      });
      dialogRef.afterClosed().subscribe(res => {
        if (res === 'register') {
          this.openRegister(idSession);
        }
        console.log('Respuesta del Cierre', res);
      });
    });
  }

  openRegister(idSession:number): void {
    this._sessionService.details(idSession).subscribe( ({data}) => {
      const dialogRef = this._dialog.open(DialogRegisterComponent, {
        width: '750px',
        data: data as DetailsSession[]
      });
      dialogRef.afterClosed().subscribe(res => {
        console.log('Respuesta del Cierre', res);
      });
    });
  }

}
