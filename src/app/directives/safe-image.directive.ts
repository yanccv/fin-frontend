import { Directive, HostListener, Input } from '@angular/core';

@Directive({
  selector: 'img[appSafeImage]',
  standalone: false,
})
export class SafeImageDirective {
  @Input() appSafeImage = 'assets/images/default-profile.svg';

  @HostListener('error', ['$event'])
  onError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img.src && !img.src.endsWith(this.appSafeImage)) {
      img.src = this.appSafeImage;
    }
  }
}
