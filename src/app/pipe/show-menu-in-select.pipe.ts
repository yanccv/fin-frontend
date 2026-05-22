import { Pipe, PipeTransform } from '@angular/core';
import { MenuView } from '@interfaces/menu/menu';

@Pipe({
  name: 'showMenuInSelect'
})
export class ShowMenuInSelectPipe implements PipeTransform {

  transform(value: { padre: MenuView | null; caption: string }): unknown {
    if (typeof value.padre !== 'undefined' && value.padre !== null) {
      return Number(value.padre.id) > 0 ? ' >> '  + value.caption : value.caption;
    } else {
      return value.caption
    }
  }

}
