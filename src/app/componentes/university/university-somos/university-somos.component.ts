import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-somos-university',
  templateUrl: './university-somos.component.html',
  styleUrls: ['./university-somos.component.scss']
})
export class UniversitySomosComponent {
  @ViewChild('player') player!: ElementRef<HTMLInputElement>

}
