import { Component, OnInit, ViewChild, inject } from '@angular/core';

import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { MenusService } from '@servicios/menus.service';
import { Menu } from '@interfaces/menu/menu';
import { MenuEditComponent } from '../menu-edit/menu-edit.component';
import { RestApi } from '@interfaces/common/rest-api';

@Component({
  selector: 'app-menu',
  templateUrl: './menu-list.component.html',
})

export class MenuListComponent implements OnInit {
  private _serviceMenu = inject(MenusService);
  _dialog = inject(MatDialog);

  displayedColumns: string[] = ['id', 'menu','caption', 'link', 'target', 'permisos', 'orden', 'ordensm', 'actionlg'];
  public menuInfo!: MatTableDataSource<Menu>;
  public menuParents!: Menu[];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  constructor() {
    this._serviceMenu.list().subscribe( (data: RestApi) => {
      // const menuList = data.data as Menu[];
      this.menuInfo = new MatTableDataSource<Menu>(data.data as Menu[]) ;
      this.menuInfo.paginator = this.paginator;
      this.menuInfo.sort = this.sort;

      this.menuParents = data.data.filter( (menu: Menu) => menu.idpadre == null && (Number(menu.ordensm) === 0 || menu.ordensm == null)) as Menu[];
      console.log(this.menuParents);

    })
  }

  ngOnInit(): void {
  }

  applyFilter(_event: Event) {
    return true;
  }

  addMenu() {
    const dialogRef = this._dialog.open(MenuEditComponent, {
      width: '750px',
      data: Object.assign({}, { 'parents': this.menuParents}) as Menu
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
        this.menuInfo.data =  res.data
      }
      console.log('Respuesta del Cierre addMenu', res);
    });
  }

  editMenu(data: Menu) {
    const dialogRef = this._dialog.open(MenuEditComponent, {
      width: '750px',
      data: Object.assign(data, { 'parents': this.menuParents}) as Menu
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
          this.menuInfo.data =  res.data
          this.menuParents = res.data.filter( (menu: Menu) => Number(menu.ordensm) === 0) as Menu[];
      }
    });
  }

  move(item: Menu, type: string) {
    this._serviceMenu.move(item.id, type).subscribe( (res) => {
      if (res.success) {
        if (Array.isArray(res.data) && res.data.length > 0) {
          this.menuInfo.data = res.data;
        }
      }
    })
  }

  isParent(row: Menu): boolean {
    return row.idpadre == null && (Number(row.ordensm) === 0 || row.ordensm == null);
  }

  showMenu(row: Menu): string {
    return this.isParent(row) ? row.caption : '';
  }

  showOrdenMenu(row: Menu): number | string {
    return this.isParent(row) ? row.ordenm : '-';
  }

  showSubMenu(row: Menu): string {
    return this.isParent(row) ? '' : row.caption;
  }

  showOrdenSubMenu(row: Menu): number | string {
    return this.isParent(row) ? '-' : row.ordensm;
  }

}
