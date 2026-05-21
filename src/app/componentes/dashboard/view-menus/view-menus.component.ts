import { Component, OnInit, Inject, ViewChild } from '@angular/core';

import {  UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, NgForm, Validators} from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { PerfilesService } from '@servicios/perfiles.service';
import { Menu, MenuView } from '@interfaces/menu/menu';
import { MenusService } from '@servicios/menus.service';

@Component({
  selector: 'app-view-menus',
  templateUrl: './view-menus.component.html',
  styleUrls: ['./view-menus.component.scss']
})
export class ViewMenusComponent implements OnInit {
  displayedColumns: string[] = ['id', 'menu','submenu','permisos', 'actionxs'];
  public perfilesMenu!: MatTableDataSource<MenuView>;
  public perfiles: MenuView[] = [];

  public menuForm: UntypedFormGroup;
  public listMenu!: Menu[];

  public labelButton = 'Agregar';

  public newMenu: number = 1;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private _perfilesService: PerfilesService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public _dialogRef: MatDialogRef<ViewMenusComponent>,
    public _dialog: MatDialog,
    private _snackBar: MatSnackBar,
    public _formBuilder: UntypedFormBuilder,
    public _menuService: MenusService
  ) {
    this._perfilesService.getMenus(this.data)
    .subscribe( (res) => {
        if (res.success) {
            this.perfiles = res.data as MenuView[];
            console.log({load: this.perfiles});

            this.perfilesMenu = new MatTableDataSource<MenuView>(this.perfiles) ;
            this.perfilesMenu.paginator = this.paginator;
            this.perfilesMenu.sort = this.sort;
        } else {
            this.openSnackBar(res.message, 'snack-bar-error');
        }
    });

    this._menuService.list().subscribe((res) => {
        if (res.success) {
            this.listMenu = res.data as Menu[];
        }
    })

    this.menuForm = this._formBuilder.group({
        id: '',
        idmenu: null,
        caption: '',
        padre: null,
        ordenm: null,
        ordensm: null,
        permisosp: this._formBuilder.array([]),
        permisosm: this._formBuilder.array([])
    });
  }

  ngOnInit(): void {
  }

  get permissions() {
    return this.menuForm.get('permisosp')! as UntypedFormArray;
  }

  getFGPermiso(permiso: any) : UntypedFormGroup {
    return permiso.controls as UntypedFormGroup;
  }
  /**
   * Carga los permisos en el formArray
   * @param permisos string
   * @returns
   */
  createPermissions(menu: any, row: any) {

    console.log('menu en createPermissions',menu, 'Row >>> ', row);

    this.menuForm.get('idmenu')!.setValue(menu.id)
    this.menuForm.get('id')!.setValue((row === null ? null : row.id ));
    this.menuForm.get('padre')!.setValue(menu.padre);
    this.menuForm.get('ordenm')!.setValue(menu.ordenm);
    this.menuForm.get('ordensm')!.setValue(menu.ordensm);

    // this.menuForm.get('idmenu').setValue(menu.idmenu)
    let permisos = JSON.parse(menu.permisos);
    let permisospm = row === null ? row : JSON.parse(row.permisosp);
    (this.menuForm.controls['permisosp'] as UntypedFormArray).clear();

    console.log('permisos ',permisos.length);
    if (Object.keys(permisos).length === 0) {
      this.permissions.push(new UntypedFormGroup({}));
      return;
    }
    let permissionsGroup = new UntypedFormGroup({});
    Object.entries(permisos[0]).forEach((item) => {
      const [key,value] = item;
      let permissionValue = value;
      if (typeof permisospm == 'object' && permisospm !== null) {
        if (Object.values(permisospm[0]).length > 0) {
          const permisoMenu = Object.entries(permisospm[0]).filter(item => item[0] === key);
          permissionValue = false;
          if (permisoMenu.length > 0) {
            permissionValue = permisoMenu[0][1];
          }
        }
      }
      permissionsGroup.addControl(key, new UntypedFormControl(permissionValue));
    });
    this.permissions.push(permissionsGroup);
  }

  addMenu() {
    let newMenu = this.getMenuForm();
    if (newMenu.idmenu === null) {
      this.openSnackBar(['Debe seleccionar el menú o sub-menu a agregar'],'snack-bar-error');
    } else {
      let indexFound = this.perfiles.findIndex(item => item.idmenu === newMenu.idmenu);
      if (indexFound === -1) {
        this.perfiles.push(this.getMenuForm());
        this.perfiles.sort((a, b) => {
          if (a.ordenm !== b.ordenm) {
              return a.ordenm - b.ordenm;
          }
          return a.ordensm - b.ordensm;
        });
        this.perfilesMenu = new MatTableDataSource<MenuView>(this.perfiles) ;
        this.perfilesMenu.paginator = this.paginator;
        this.perfilesMenu.sort = this.sort;
      }
    }
    this.resetForm();
  }

  getMenuForm() {
    console.log({'Padre': this.menuForm.get('padre')!.value, typeof: (typeof this.menuForm.get('padre')!.value)});
    const padre = this.menuForm.get('padre')!.value;

    return {
      id: this.menuForm.get('id')!.value,
      idmenu: this.menuForm.get('idmenu')!.value,
      caption: this.menuForm.get('caption')!.value,


      padre: padre ? padre.id : padre,
      ordenm: this.menuForm.get('ordenm')!.value,
      ordensm: this.menuForm.get('ordensm')!.value,
      permisosm: '[{}]',
      permisosp: JSON.stringify(this.menuForm.get('permisosp')!.value)
    }
  }

  resetForm() {
    (this.menuForm.controls['permisosp'] as UntypedFormArray).clear();
    this.menuForm.reset();
    this.newMenu = 1;
  }

  edit(row: any) {
    this.labelButton = 'Guardar';
    this.newMenu = 0;
    this.menuForm.get('id')!.setValue(row.id);
    this.menuForm.get('idmenu')!.setValue(row.idmenu);
    this.menuForm.get('caption')!.setValue(row.caption);
    const menu = this.listMenu.filter(item => item.id === row.idmenu);
    this.createPermissions(menu[0], row);
  }

  updateMenu() {
    let newMenu = this.getMenuForm();
    console.log('newMenu >',newMenu);

    // var indexFound = myArray.findIndex(item => item.id === 2);
    let indexFound = this.perfiles.findIndex( item => item.id === newMenu.id);
    this.perfiles[indexFound].id =newMenu.id;
    this.perfiles[indexFound].idmenu =newMenu.idmenu;
    this.perfiles[indexFound].caption =newMenu.caption;
    this.perfiles[indexFound].permisosp =newMenu.permisosp;
    this.perfiles[indexFound].permisosm =newMenu.permisosm;
    this.resetForm();
  }

  save() {
    const formData = {idperfil: this.data, menus: this.perfiles};
    console.log(formData);
    this._perfilesService.saveMenus(formData).subscribe( (res) => {
      if (res.success) {
        this.openSnackBar(res.message,'snack-bar-done');
        this.close();
      } else {
        this.openSnackBar(res.message,'snack-bar-error');
      }
    })

    this.labelButton = 'Agregar';

  }

  remove(row: any) {
    this.perfiles = this.perfiles.filter(item => item.id !== row.id);
    this.perfilesMenu.data = this.perfiles;
  }

  close() {
  this._dialogRef.close();
  }

  showMenu(row: Menu): string {
    return (Number(row.ordensm) !== 0) ? '' : row.caption;
  }

  showOrdenMenu(row: Menu): any {
    return (Number(row.ordensm) === 0) ? row.ordenm : '-';
  }

  showSubMenu(row: Menu): string {
    return (Number(row.ordensm) === 0) ? '' : row.caption;
  }

  showOrdenSubMenu(row: Menu): any {
    return (Number(row.ordensm) === 0) ? '-' : row.ordensm;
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
