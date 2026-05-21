import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-somos',
  templateUrl: './fin-somos.component.html',
  styleUrls: ['./fin-somos.component.scss']
})
export class FinSomosComponent {
  @ViewChild('player') player!: ElementRef<HTMLInputElement>

}
