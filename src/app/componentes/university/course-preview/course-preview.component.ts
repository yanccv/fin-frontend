import { Component, OnInit, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DetailsSession } from '@interfaces/session/details-session';
import { PublishSession } from '@interfaces/session/publish-session';
import { SessionsService } from '@services/sessions.service';

import { SessionCard } from '@interfaces/session/session-card';


@Component({
  selector: 'app-course-preview',
  templateUrl: './course-preview.component.html',
  styleUrls: ['./course-preview.component.scss']
})
export class CoursePreviewComponent implements OnInit {
    private _sessionService = inject(SessionsService);
    _dialog = inject(MatDialog);


    public publishSession: PublishSession[];
    public detailsSession: DetailsSession[] = [];
    public monedaDefault = 'USD';

  ngOnInit(): void {
    this._sessionService.publish().subscribe( ({data}) => {
        this.publishSession = data as PublishSession[];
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

}
