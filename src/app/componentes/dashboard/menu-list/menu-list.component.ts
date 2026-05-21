import { Component, OnInit, ViewChild } from '@angular/core';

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
  displayedColumns: string[] = ['id', 'menu','caption', 'link', 'target', 'permisos', 'orden', 'ordensm', 'actionlg'];
  public menuInfo!: MatTableDataSource<Menu>;
  public menuParents!: Menu[];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  constructor(private _serviceMenu: MenusService, public _dialog: MatDialog) {
    this._serviceMenu.list().subscribe( (data: RestApi) => {
      // const menuList = data.data as Menu[];
      this.menuInfo = new MatTableDataSource<Menu>(data.data as Menu[]) ;
      this.menuInfo.paginator = this.paginator;
      this.menuInfo.sort = this.sort;

      this.menuParents = data.data.filter( (menu:any) => Number(menu.ordensm) === 0) as Menu[];
      console.log(this.menuParents);

      // this.menuParents = data.data.filter( (menu) => {
      //   console.log('ordensm', menu);
      //   return menu;
      // }) as Menu[];
    })
  }

  ngOnInit(): void {
  }

  applyFilter(event: any) {
    return true;
  }

  addMenu() {
    const dialogRef = this._dialog.open(MenuEditComponent, {
      width: '750px',
      data: <Menu> Object.assign({}, { 'parents': this.menuParents})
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
      data: <Menu> Object.assign(data, { 'parents': this.menuParents})
    });
    dialogRef.afterClosed().subscribe(res => {
      if (typeof res === 'object') {
          this.menuInfo.data =  res.data
          this.menuParents = res.data.filter( (menu: Menu) => Number(menu.ordensm) === 0) as Menu[];
      }
    });
  }

  move(item: any, type: string) {
    this._serviceMenu.move(item.id, type).subscribe( (res) => {
      if (res.success) {
        if (res.data.length > 0) {
          this.menuInfo.data =  res.data
        }
      }
      console.log('respuesta de move desde el servicio menu > move');
    })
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

}
