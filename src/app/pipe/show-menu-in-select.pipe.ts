import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'showMenuInSelect'
})
export class ShowMenuInSelectPipe implements PipeTransform {

  transform(value: any, ...args: unknown[]): unknown {
    if (typeof value.padre !== 'undefined' && value.padre !== null) {
      return Number(value.padre.id) > 0 ? ' >> '  + value.caption : value.caption;
    } else {
      return value.caption
    }
  }

}
