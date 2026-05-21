import { Pipe, PipeTransform } from '@angular/core';
import { Permit } from '@interfaces/permiso/permiso';

@Pipe({
  name: 'showPermissions'
})
export class ShowPermissionsPipe implements PipeTransform {

  transform(value: any, ...args: unknown[]): Permit[] {
    value =JSON.parse(value);
    let permissions: any = [];
    Object.entries(value[0]).forEach(item => {
      const [key, value] = item;
      if (value) {
        permissions.push({key: key, value: value});
      };
    })
    return permissions;
  }

}
