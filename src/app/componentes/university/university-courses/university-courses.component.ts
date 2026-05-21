import { AfterViewInit, Component, OnInit } from '@angular/core';
import { DetailsSession } from '@interfaces/session/details-session';
import { PublishSession } from '@interfaces/session/publish-session';
import { Session } from '@interfaces/session/session';
import { SessionCard } from '@interfaces/session/session-card';
import { SessionsService } from '@servicios/sessions.service';

@Component({
  selector: 'app-university-courses',
  templateUrl: './university-courses.component.html',
  styleUrls: ['./university-courses.component.scss']
})
export class UniversityCoursesComponent implements OnInit, AfterViewInit {

  public publishSession: PublishSession[] = [];
  public detailsSession: DetailsSession[] = [];
  public monedaDefault: string = 'USD';

  constructor(
    private _sessionService: SessionsService,
    // public _dialog: MatDialog
  ) {
    this._sessionService.publish().subscribe( ({data}) => {
      // data.pop();
      // data.pop();
      this.publishSession = data as PublishSession[];
    });
  }

  ngOnInit(): void {

  }

  ngAfterViewInit(): void {

  }

  // getSessionPreview(sesion: Session) : SessionCard {
  //   return {
  //       id: sesion.id!,
  //       image: sesion.image!,
  //       costo: sesion.costo!,
  //       moneda: this.monedaDefault
  //   };
  // }

}
