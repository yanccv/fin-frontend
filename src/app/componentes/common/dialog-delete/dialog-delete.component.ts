import { Component, OnInit, inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-delete',
  templateUrl: './dialog-delete.component.html',
  styleUrls: ['./dialog-delete.component.scss']
})
export class DialogDeleteComponent implements OnInit {
  _dialog = inject<MatDialogRef<DialogDeleteComponent>>(MatDialogRef);
  data = inject(MAT_DIALOG_DATA);


  constructor() {
    if ( typeof this.data == 'undefined' || this.data == null) {
      this.data = {
        title: 'Confirmacion',
        question: 'Desea eliminar el registro?',
        no: 'No',
        yes: 'Yes'
      }
    }
  }

  ngOnInit(): void {
  }

  onNoClick() {
    this._dialog.close();
  }

}
