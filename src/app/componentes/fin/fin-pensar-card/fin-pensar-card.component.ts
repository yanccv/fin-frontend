import { AfterViewInit, Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { PensarCard } from '@interfaces/pensar-card/pensar-card';
import { AgendarComponent } from '@pages/perfil-profesional/agendar/agendar.component';

@Component({
  selector: 'app-fin-pensar-card',
  templateUrl: './fin-pensar-card.component.html',
  styleUrls: ['./fin-pensar-card.component.scss']
})
export class FinPensarCardComponent implements OnInit, AfterViewInit {
  @Input() cardInfo!: PensarCard;
  body: SafeHtml = '';
  @Output() onClick = new EventEmitter();


  constructor(
    public sanitizer: DomSanitizer,
    private _dialog : MatDialog
  ) {

  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.body = this.sanitizer.bypassSecurityTrustHtml(this.cardInfo.body);
  }
}
