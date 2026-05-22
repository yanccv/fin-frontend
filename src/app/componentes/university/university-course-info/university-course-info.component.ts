import { Component, OnInit, inject } from '@angular/core';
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
  _dialog = inject<MatDialogRef<UniversityCoursePreviewCardsComponent>>(MatDialogRef);
  data = inject<DetailsSession>(MAT_DIALOG_DATA);
  private _sessionService = inject(SessionsService);
  sanitizer = inject(DomSanitizer);


  public detailsSession: DetailsSession[] = [];
  public panelOpenState = false;

  ngOnInit(): void {
    console.log({"data Recibida in Course Info": this.data});

  }

  closeDialog(): void {
    this._dialog.close();
  }
  registerDialog(): void {
    this._dialog.close('register');
  }

}
