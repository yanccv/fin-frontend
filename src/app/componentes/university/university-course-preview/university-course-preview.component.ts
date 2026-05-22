import { Component, Input, OnInit, inject } from '@angular/core';
import { SessionsService } from '@servicios/sessions.service';
import { PublishSession } from '@interfaces/session/publish-session';
import { MatDialog } from '@angular/material/dialog';
import { DetailsSession } from '@interfaces/session/details-session';
import { UniversityCourseInfoComponent } from '../university-course-info/university-course-info.component';
import { UniversityCourseRegisterComponent } from '../university-course-register/university-course-register.component';



@Component({
  selector: 'app-university-course-preview',
  templateUrl: './university-course-preview.component.html',
  styleUrls: ['./university-course-preview.component.scss']
})
export class UniversityCoursePreviewCardsComponent implements OnInit {
  private _sessionService = inject(SessionsService);
  private _dialog = inject(MatDialog);

  @Input({ required: true }) items!: PublishSession[];
  public moneda = 'USD';

  ngOnInit(): void {
    console.log('sesion in', this.items);
  }

  openDetails(idSession: number): void {
    this._sessionService.details(idSession).subscribe( ({data}) => {
      const dialogRef = this._dialog.open(UniversityCourseInfoComponent, {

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
      const dialogRef = this._dialog.open(UniversityCourseRegisterComponent, {
        closeOnNavigation: true,
        width: '750px',
        data: data as DetailsSession[],

      });
      dialogRef.afterClosed().subscribe(res => {
        console.log('Respuesta del Cierre', res);
      });
    });
  }

}
