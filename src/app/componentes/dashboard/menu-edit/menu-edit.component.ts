import { Component, Inject, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup } from '@angular/forms';
import {  AbstractControl, UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, NgForm, Validators} from '@angular/forms';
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
  public menusForm!: UntypedFormGroup;
  public menuParents!: Menu[];
  public filteredPadre!: Observable < Menu[] >;
  public titleForm = 'Edit';


  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private formBuilder: UntypedFormBuilder,
    public _dialogRef: MatDialogRef<MenuEditComponent>,
    public _dialog: MatDialog,
    private _menuService: MenusService,
    private _snackBar: MatSnackBar,
    ) {
      if (typeof this.data.caption === 'undefined') {
        this.titleForm = 'New';
      }
  }

  get permissions() {
    return this.menusForm.get('permisos') as UntypedFormArray;
  }

  onlypermit(permit: AbstractControl) : UntypedFormGroup {
    return permit as UntypedFormGroup;
  }

  getChecked(item: any) : boolean {
    return item.value as boolean;
  }

  ngOnInit(): void {
    this.menusForm = this.formBuilder.group({
      id: this.data.id,
      caption: this.data.caption,
      link: this.data.link,
      target: this.data.target,
      permisos: this.formBuilder.array([]),
      padre: this.data.padre === null ? '' : this.data.padre,
      ordenm: this.data.ordenm,
      ordensm: this.data.ordensm,
      estatus: this.data.estatus
    });
    if (typeof this.data.permisos !== 'undefined') {
      this.createPermissions(JSON.parse(this.data.permisos));
    }

    this.menuParents = this.data.parents;
    this.filteredPadre = this.menusForm.get('padre')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value.caption)), map(menu => (menu ? this._filterPadre(menu) : this.menuParents.slice())),);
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
      this.permissions.push(new UntypedFormGroup({}));
      return;
    }
    let permissionsGroup = new UntypedFormGroup({});
    Object.entries(permisos[0]).forEach((item) => {
      const [key,value] = item;
      permissionsGroup.addControl(key, new UntypedFormControl(value));
    });
    this.permissions.push(permissionsGroup);
  }

  showChecks(item:any) {

    console.log(item.name);
    // const control = this.menusForm.get(item);
    // console.log('Control > ',control);

    // if (control) {
    //   const controlName = control.name;
    //   console.log(`Control name: ${controlName}`);
    // }

  }

  getName(control: UntypedFormControl): string | null {
    return Object.entries(control.parent?.controls ?? []).find(([_, value]) => value === control)?.[0] ?? null;
  }

  save() {
    this._menuService.save(this.menusForm.value, this.titleForm).subscribe( (res) => {
      if (res.success) {
        this.openSnackBar(res.message, 'done');
        let data = {
          type: this.titleForm,
          menu: this.menusForm.value,
          data: res.data
        }
        this._dialogRef.close(data);
      } else {
        this.openSnackBar(res.message, 'error');
      }
    })
  }

  addPermiso(permiso: any) {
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
            let permissionsGroup = new UntypedFormGroup({});
            permissionsGroup.addControl(res.permiso, new UntypedFormControl(true));
            this.permissions.push(permissionsGroup);
          } else {
            (this.permissions.controls[0] as UntypedFormGroup).addControl(res.permiso, new UntypedFormControl(true));
          }
        } else {
          this.deletePermiso(permiso);
          (this.permissions.controls[0] as UntypedFormGroup).addControl(res.permiso, new UntypedFormControl(true));
        }
      }
    });
  }

  deletePermiso(permiso: any) {
    (this.permissions.controls[0] as UntypedFormGroup).removeControl(permiso);
  }

  close() {
    this._dialogRef.close();
  }

  /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
  openSnackBar(message: Array<Object>, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

}
