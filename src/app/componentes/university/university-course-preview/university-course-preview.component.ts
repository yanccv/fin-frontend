import { Component, Input, OnInit } from '@angular/core';
// import { MatDialog } from '@angular/material/dialog';
// import { DialogPreviewCourseComponent } from '../../dialog-preview-course/dialog-preview-course.component';
// import { DialogRegisterComponent } from '../../dialog-register/dialog-register.component';
import { SessionsService } from '@servicios/sessions.service';
// import { DetailsSession } from '@interfaces/session/details-session';
// import { SessionCard } from '@interfaces/session/session-card';
import { PublishSession } from '@interfaces/session/publish-session';
import { MatDialog } from '@angular/material/dialog';
import { DetailsSession } from '@interfaces/session/details-session';
import { UniversityCourseInfoComponent } from '../university-course-info/university-course-info.component';
import { UniversityCourseRegisterComponent } from '../university-course-register/university-course-register.component';
// import { UniversityCourseRegisterComponent } from '../university-course-register/university-course-register.component';



@Component({
  selector: 'university-course-preview',
  templateUrl: './university-course-preview.component.html',
  styleUrls: ['./university-course-preview.component.scss']
})
export class UniversityCoursePreviewCardsComponent implements OnInit {
  @Input() items!: PublishSession[];
  public moneda = 'USD';
  constructor(
    private _sessionService: SessionsService,
    private _dialog: MatDialog
    ) { }

  ngOnInit(): void {
    console.log('sesion in', this.items);
  }

  openDetails(idSession: number): void {
    this._sessionService.details(idSession).subscribe( ({data}) => {
      const dialogRef = this._dialog.open(UniversityCourseInfoComponent, {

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
      const dialogRef = this._dialog.open(UniversityCourseRegisterComponent, {
        closeOnNavigation: true,
        width: '750px',
        data: <DetailsSession[]> data,

      });
      dialogRef.afterClosed().subscribe(res => {
        console.log('Respuesta del Cierre', res);
      });
    });
  }

}
