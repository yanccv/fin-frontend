import { Pipe, PipeTransform } from '@angular/core';
import { Permit } from '@interfaces/permiso/permiso';

@Pipe({
  name: 'showPermissions'
})
export class ShowPermissionsPipe implements PipeTransform {

  transform(value: string | null | undefined): Permit[] {
    if (!value) return [];
    let parsed: Record<string, unknown>[];
    try {
      parsed = JSON.parse(value) as Record<string, unknown>[];
    } catch {
      return [];
    }
    if (!Array.isArray(parsed) || !parsed[0]) return [];
    const permissions: Permit[] = [];
    Object.entries(parsed[0]).forEach(item => {
      const [key, val] = item;
      if (val) {
        permissions.push({key: key, value: val as boolean});
      };
    })
    return permissions;
  }

}
