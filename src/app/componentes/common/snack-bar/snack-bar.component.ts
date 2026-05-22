import { Component, OnInit, inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-snack-bar',
  templateUrl: './snack-bar.component.html',
  styleUrls: ['./snack-bar.component.scss']
})
export class SnackBarComponent implements OnInit {
  data = inject(MAT_SNACK_BAR_DATA);
  private sanitizer = inject(DomSanitizer);


  public messages: string[] = ['Default message'];
  public safeMessages: SafeHtml[] = [];



  ngOnInit(): void {
    console.log('Data recibida en SnackBarComponent:', this.data, ' typeof:',typeof this.data);

    if (Array.isArray(this.data)) {
      if (this.data.length > 0) {
        const first = this.data[0] as string | { message: string };
        if (typeof first === 'string') {
          console.log('Es array de strings', first);
          this.messages = this.data as string[];
        } else if (typeof first === 'object' && 'message' in first) {
          this.messages = (this.data as { message: string }[]).map(item => item.message);
        }
      }
      this.safeMessages = this.messages.map(message => this.sanitizer.bypassSecurityTrustHtml(message));
    } else {
      this.safeMessages = [this.data]
    }
  }
}
