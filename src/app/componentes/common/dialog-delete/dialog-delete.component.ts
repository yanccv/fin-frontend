import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-delete',
  templateUrl: './dialog-delete.component.html',
  styleUrls: ['./dialog-delete.component.scss']
})
export class DialogDeleteComponent implements OnInit {

  constructor(
    public _dialog: MatDialogRef<DialogDeleteComponent>, @Inject(MAT_DIALOG_DATA) public data: any
  ) {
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
