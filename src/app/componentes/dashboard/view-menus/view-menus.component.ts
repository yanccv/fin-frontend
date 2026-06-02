import { Component, OnInit, ViewChild, inject } from '@angular/core';

import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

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
  private _perfilesService = inject(PerfilesService);
  data = inject(MAT_DIALOG_DATA);
  _dialogRef = inject<MatDialogRef<ViewMenusComponent>>(MatDialogRef);
  _dialog = inject(MatDialog);
  private _snackBar = inject(MatSnackBar);
  _formBuilder = inject(FormBuilder);
  _menuService = inject(MenusService);

  displayedColumns: string[] = ['id', 'menu','submenu','permisos', 'actionxs'];
  public perfilesMenu!: MatTableDataSource<MenuView>;
  public perfiles: MenuView[] = [];

  public menuForm: FormGroup;
  public listMenu!: Menu[];

  public labelButton = 'Agregar';

  public newMenu = 1;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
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

  menuInputControl = new FormControl<string | Menu>('');

  filteredMenus!: Observable<Menu[]>;

  ngOnInit(): void {
    this.filteredMenus = this.menuInputControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filterMenus(value))
    );
  }

  private _filterMenus(value: string | Menu | null): Menu[] {
    if (!this.listMenu) return [];
    const filterValue = typeof value === 'string' ? value.toLowerCase() : value?.caption?.toLowerCase() || '';
    return this.listMenu.filter(menu => menu.caption.toLowerCase().includes(filterValue));
  }

  displayFn(menu: Menu | null): string {
    return menu ? menu.caption : '';
  }

  onMenuSelected(event: MatAutocompleteSelectedEvent): void {
    const menu = event.option.value as Menu;
    this.createPermissions(menu, null);
  }

  get permissions() {
    return this.menuForm.get('permisosp')! as FormArray;
  }

  getFGPermiso(permiso: AbstractControl) : Record<string, AbstractControl> {
    return (permiso as FormGroup).controls;
  }
  /**
   * Carga los permisos en el formArray
   * @param permisos string
   * @returns
   */
  createPermissions(menu: Menu, row: MenuView | null) {

    console.log('menu en createPermissions',menu, 'Row >>> ', row);

    this.menuForm.get('idmenu')!.setValue(menu.id)
    this.menuForm.get('id')!.setValue((row === null ? null : row.id ));
    this.menuForm.get('padre')!.setValue(menu.padre);
    this.menuForm.get('ordenm')!.setValue(menu.ordenm);
    this.menuForm.get('ordensm')!.setValue(menu.ordensm);

    const permisos = JSON.parse(menu.permisos);
    const permisospm = row === null ? row : JSON.parse(row.permisosp);
    (this.menuForm.controls['permisosp'] as FormArray).clear();

    console.log('permisos ',permisos.length);
    if (Object.keys(permisos).length === 0) {
      this.permissions.push(new FormGroup({}));
      return;
    }
    const permissionsGroup = new FormGroup({});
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
      permissionsGroup.addControl(key, new FormControl(permissionValue));
    });
    this.permissions.push(permissionsGroup);
  }

  addMenu() {
    const newMenu = this.getMenuForm();
    if (newMenu.idmenu === null) {
      this.openSnackBar(['Debe seleccionar el menú o sub-menu a agregar'],'snack-bar-error');
    } else {
      const indexFound = this.perfiles.findIndex(item => item.idmenu === newMenu.idmenu);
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
    (this.menuForm.controls['permisosp'] as FormArray).clear();
    this.menuForm.reset();
    this.menuInputControl.reset();
    this.newMenu = 1;
  }

  edit(row: MenuView) {
    this.labelButton = 'Guardar';
    this.newMenu = 0;
    this.menuForm.get('id')!.setValue(row.id);
    this.menuForm.get('idmenu')!.setValue(row.idmenu);
    this.menuForm.get('caption')!.setValue(row.caption);
    const menu = this.listMenu.find(item => item.id === row.idmenu);
    if (menu) {
      this.menuInputControl.setValue(menu);
      this.createPermissions(menu, row);
    }
  }

  updateMenu() {
    const newMenu = this.getMenuForm();
    console.log('newMenu >',newMenu);

    const indexFound = this.perfiles.findIndex( item => item.id === newMenu.id);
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

  remove(row: MenuView) {
    this.perfiles = this.perfiles.filter(item => item.id !== row.id);
    this.perfilesMenu.data = this.perfiles;
  }

  close() {
  this._dialogRef.close();
  }

  showMenu(row: Menu): string {
    return (Number(row.ordensm) !== 0) ? '' : row.caption;
  }

  showOrdenMenu(row: Menu): number | string {
    return (Number(row.ordensm) === 0) ? row.ordenm : '-';
  }

  showSubMenu(row: Menu): string {
    return (Number(row.ordensm) === 0) ? '' : row.caption;
  }

  showOrdenSubMenu(row: Menu): number | string {
    return (Number(row.ordensm) === 0) ? '-' : row.ordensm;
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
