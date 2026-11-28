import { Component, OnInit, inject } from '@angular/core';
// import { FormBuilder, FormGroup } from '@angular/forms';
import {  AbstractControl, FormArray, FormBuilder, FormControl, FormGroup} from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Menu } from '@interfaces/menu/menu';
import { MenusService } from '@servicios/menus.service';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { MenuPermisosEditComponent } from '../menu-permisos-edit/menu-permisos-edit.component';
@Component({
  selector: 'app-menu-edit',
  templateUrl: './menu-edit.component.html',
  styleUrls: ['./menu-edit.component.scss']
})
export class MenuEditComponent implements OnInit {
  data = inject<Menu>(MAT_DIALOG_DATA);
  private formBuilder = inject(FormBuilder);
  _dialogRef = inject<MatDialogRef<MenuEditComponent>>(MatDialogRef);
  _dialog = inject(MatDialog);
  private _menuService = inject(MenusService);
  private _snackBar = inject(MatSnackBar);

  public menusForm!: FormGroup;
  public menuParents!: Menu[];
  public filteredPadre!: Observable < Menu[] >;
  public titleForm = 'Edit';


  constructor() {
      if (typeof this.data.caption === 'undefined') {
        this.titleForm = 'New';
      }
  }

  get permissions() {
    return this.menusForm.get('permisos') as FormArray;
  }

  onlypermit(permit: AbstractControl) : FormGroup {
    return permit as FormGroup;
  }

  getChecked(item: AbstractControl) : boolean {
    return item.value as boolean;
  }

  ngOnInit(): void {
    this.menuParents = this.data.parents ?? [];
    const padreId = this.data.idpadre ?? this.data.padre?.id ?? null;
    const padreValue = padreId != null ? this.menuParents.find(m => m.id === Number(padreId)) ?? '' : '';

    this.menusForm = this.formBuilder.group({
      id: this.data.id,
      caption: this.data.caption,
      link: this.data.link,
      target: this.data.target,
      permisos: this.formBuilder.array([]),
      padre: padreValue,
      ordenm: this.data.ordenm,
      ordensm: this.data.ordensm,
      estatus: this.data.estatus
    });
    if (typeof this.data.permisos !== 'undefined') {
      this.createPermissions(JSON.parse(this.data.permisos));
    }

    this.filteredPadre = this.menusForm.get('padre')!.valueChanges.pipe(
      startWith(''),
      map(value => (typeof value === 'string' ? value : value?.caption ?? '')),
      map(caption => (caption ? this._filterPadre(caption) : this.menuParents.slice())),
    );
  }


  displayFnPadre(menu : Menu): string {
    console.log('displayfnPadre return ', menu && menu.caption ? menu.caption : '');

    return menu && menu.caption ? menu.caption : '';
  }

  private _filterPadre(filtroPadre : string): Menu[]{
    console.log('filter:', filtroPadre);
    const filterValue = filtroPadre.toLowerCase();
    return this.menuParents.filter(option => option.caption.toLowerCase().includes(filterValue));
}


  createPermissions(permisos: object[]) {
    if (Object.keys(permisos).length === 0) {
      this.permissions.push(new FormGroup({}));
      return;
    }
    const permissionsGroup = new FormGroup({});
    Object.entries(permisos[0]).forEach((item) => {
      const [key,value] = item;
      permissionsGroup.addControl(key, new FormControl(value));
    });
    this.permissions.push(permissionsGroup);
  }

  showChecks(item:Record<string, unknown>) {

    console.log(item.name);
    // const control = this.menusForm.get(item);
    // console.log('Control > ',control);

    // if (control) {
    //   const controlName = control.name;
    //   console.log(`Control name: ${controlName}`);
    // }

  }

  getName(control: FormControl): string | null {
    return Object.entries(control.parent?.controls ?? []).find(([_, value]) => value === control)?.[0] ?? null;
  }

  save() {
    const raw = this.menusForm.getRawValue();
    const padre = raw.padre;
    const payload = {
      ...raw,
      padre: typeof padre === 'object' && padre !== null ? padre.id : (padre === '' || padre === 'null' ? null : padre),
    };

    this._menuService.save(payload, this.titleForm).subscribe( (res) => {
      if (res.success) {
        this.openSnackBar(res.message, 'snack-bar-done');
        this._dialogRef.close({ type: this.titleForm, menu: payload, data: res.data });
      } else {
        this.openSnackBar(res.message, 'snack-bar-error');
      }
    })
  }

  addPermiso(permiso: string) {
    console.log('Permisos:', this.permissions.length, 'Permiso:', permiso);
    const dialogRef = this._dialog.open(MenuPermisosEditComponent, {
      width: '450px',
      data: {permiso: permiso, permisos: this.permissions.length > 0 ? Object.keys(this.permissions.value[0]) : []}
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        console.log('Permisos del Formulario: ',this.permissions.controls);
        console.log('Permisos del Formulario[0]: ',this.permissions.controls[0]);

        if (res.type === 1) {
          if (this.permissions.controls.length === 0) {
            const permissionsGroup = new FormGroup({});
            permissionsGroup.addControl(res.permiso, new FormControl(true));
            this.permissions.push(permissionsGroup);
          } else {
            (this.permissions.controls[0] as FormGroup).addControl(res.permiso, new FormControl(true));
          }
        } else {
          this.deletePermiso(permiso);
          (this.permissions.controls[0] as FormGroup).addControl(res.permiso, new FormControl(true));
        }
      }
    });
  }

  deletePermiso(permiso: string) {
    (this.permissions.controls[0] as FormGroup).removeControl(permiso);
  }

  close() {
    this._dialogRef.close();
  }

  /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
  openSnackBar(message: string[] | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

}
