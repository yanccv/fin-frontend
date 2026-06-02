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
  public defaultImage = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200"><rect width="300" height="200" fill="#e0e0e0"/><text x="150" y="100" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="14" fill="#999">Sin imagen disponible</text></svg>');

  ngOnInit(): void {
    console.log('sesion in', this.items);
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src = this.defaultImage;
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
