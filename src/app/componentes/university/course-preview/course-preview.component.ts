import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DetailsSession } from '@interfaces/session/details-session';
import { PublishSession } from '@interfaces/session/publish-session';
import { SessionsService } from '@services/sessions.service';

// import { MatDialog } from '@angular/material/dialog';
import { DialogPreviewCourseComponent } from '../dialog-preview-course/dialog-preview-course.component';
import { DialogRegisterComponent } from '../dialog-register/dialog-register.component';
import { SessionCard } from '@interfaces/session/session-card';


@Component({
  selector: 'app-course-preview',
  templateUrl: './course-preview.component.html',
  styleUrls: ['./course-preview.component.scss']
})
export class CoursePreviewComponent implements OnInit {

    public publishSession: PublishSession[];
    public detailsSession: DetailsSession[] = [];
    public monedaDefault: string = 'USD';
  constructor(private _sessionService: SessionsService,
    public _dialog: MatDialog) { }

  ngOnInit(): void {
    this._sessionService.publish().subscribe( ({data}) => {
        this.publishSession = <PublishSession[]> data;
      });
  }

  getSessionPreview(sesion) : SessionCard {
    return {
        id: sesion.id,
        image: sesion.image,
        costo: sesion.costo,
        moneda: this.monedaDefault
    };
  }

//   openDetails(idSession:number): void {
//     this._sessionService.details(idSession).subscribe( ({data}) => {
//       // this.detailsSession = <DetailsSession[]> data;
//       const dialogRef = this._dialog.open(DialogPreviewCourseComponent, {
//         width: '750px',
//         data: <DetailsSession[]> data
//       });
//       dialogRef.afterClosed().subscribe(res => {
//         if (res === 'register') {
//           this.openRegister(idSession);
//         }
//         console.log('Respuesta del Cierre', res);
//       });
//     });
//   }

//   openRegister(idSession:number): void {
//     this._sessionService.details(idSession).subscribe( ({data}) => {
//       // this.detailsSession = <DetailsSession[]> data;
//       const dialogRef = this._dialog.open(DialogRegisterComponent, {
//         width: '750px',
//         data: <DetailsSession[]> data
//       });
//       dialogRef.afterClosed().subscribe(res => {
//         console.log('Respuesta del Cierre', res);
//       });
//     });
//   }
}
