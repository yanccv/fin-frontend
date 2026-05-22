import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'showPrice'
})
export class ShowPricePipe implements PipeTransform {

  transform(value: string, ...args: unknown[]): unknown {
    // console.log('showPricePipe value:', value);
    // console.log('showPricePipe args :', args);
    //    retorna con el simbolo de la moneda
    // return (typeof args[0] !== undefined ? args[0] + ' ' : '') + value.substring(0,1) + ' ' + value.substring(1);
    return (typeof args[0] !== 'undefined' ? args[0] + ' ' : '') + value;
  }

}
