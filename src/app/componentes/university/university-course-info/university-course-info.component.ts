import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { SessionsService } from '@servicios/sessions.service';
import { DetailsSession } from '@interfaces/session/details-session';
import { UniversityCoursePreviewCardsComponent } from '../university-course-preview/university-course-preview.component';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-dialog-preview-course',
  templateUrl: './university-course-info.component.html',
  styleUrls: ['./university-course-info.component.scss']
})
export class UniversityCourseInfoComponent implements OnInit {

  public detailsSession: DetailsSession[] = [];
  public panelOpenState = false;
  constructor(
    public _dialog: MatDialogRef<UniversityCoursePreviewCardsComponent>, @Inject(MAT_DIALOG_DATA) public data: DetailsSession,
    private _sessionService: SessionsService,
    public sanitizer: DomSanitizer
  ) { }

  ngOnInit(): void {
    console.log({"data Recibida in Course Info": this.data});

    // this.loadDetailsSession(this.message);


    // this._sessionService.publish(this.message);
  }


  // loadDetailsSession(idSession: number): void {
  //   this._sessionService.details(idSession).subscribe( ({data}) => {
  //     this.detailsSession = <DetailsSession[]> data;
  //   });
  // }

  closeDialog(): void {
    this._dialog.close();
  }
  registerDialog(): void {
    this._dialog.close('register');
  }

}
