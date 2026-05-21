import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DialogPreviewCourseComponent } from '../../dialog-preview-course/dialog-preview-course.component';
import { DialogRegisterComponent } from '../../dialog-register/dialog-register.component';
import { SessionsService } from '@services/sessions.service';
import { DetailsSession } from '@interfaces/session/details-session';
import { SessionCard } from '@interfaces/session/session-card';



@Component({
  selector: 'course-preview-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.scss']
})
export class CoursePreviewCardsComponent implements OnInit {
  @Input() image: string;
  @Input() costo: number;
  @Input() moneda:string;
  @Input() sesion: SessionCard;
  constructor(
    private _sessionService: SessionsService,
    public _dialog: MatDialog
    ) {
  }

  ngOnInit(): void {
    console.log('sesion in', this.sesion);

  }

  openDetails(idSession:number): void {
    this._sessionService.details(idSession).subscribe( ({data}) => {
      // this.detailsSession = <DetailsSession[]> data;
      const dialogRef = this._dialog.open(DialogPreviewCourseComponent, {
        width: '750px',
        data: <DetailsSession[]> data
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
      // this.detailsSession = <DetailsSession[]> data;
      const dialogRef = this._dialog.open(DialogRegisterComponent, {
        width: '750px',
        data: <DetailsSession[]> data
      });
      dialogRef.afterClosed().subscribe(res => {
        console.log('Respuesta del Cierre', res);
      });
    });
  }

}
