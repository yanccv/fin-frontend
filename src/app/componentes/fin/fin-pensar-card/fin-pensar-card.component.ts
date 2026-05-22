import { Component, input, output, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { PensarCard } from '@interfaces/pensar-card/pensar-card';
@Component({
  selector: 'app-fin-pensar-card',
  templateUrl: './fin-pensar-card.component.html',
  styleUrls: ['./fin-pensar-card.component.scss']
})
export class FinPensarCardComponent {
  sanitizer = inject(DomSanitizer);

  cardInfo = input.required<PensarCard>();
  clicked = output();
}
