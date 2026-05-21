import { Component, OnInit, Inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-snack-bar',
  templateUrl: './snack-bar.component.html',
  styleUrls: ['./snack-bar.component.scss']
})
export class SnackBarComponent implements OnInit {

  public messages: string[] = ['Default message'];
  public safeMessages: SafeHtml[] = [];

  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: any,
    private sanitizer: DomSanitizer,
  ) {}



  ngOnInit(): void {
    console.log('Data recibida en SnackBarComponent:', this.data, ' typeof:',typeof this.data);

    if (Array.isArray(this.data)) {
      if (this.data.length > 0) {
        if (typeof this.data[0] === 'string') {
          console.log('Es array de strings', this.data[0]);
          this.messages = this.data;
        } else if (typeof this.data[0] === 'object' && this.data[0].hasOwnProperty('message')) {
          this.messages = this.data.map(item => item.message);
        }
      }
      this.safeMessages = this.messages.map(message => this.sanitizer.bypassSecurityTrustHtml(message));
    } else {
      this.safeMessages = [this.data]
    }
  }
}
