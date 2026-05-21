

export interface Menu extends MenuView {
    // id: number;
    // caption: string;
    link?: string;
    target?: string;
    permisos: string;
    // padre?: Menu;
    // ordenm: number;
    // ordensm: number;
    estatus: number;
    parents?: Menu[];
}

export interface MenuView {
  id:number;
  idmenu?:number;
  caption:string;
  permisosm:string;
  permisosp:string;
  padre?:MenuView;
  ordenm:number;
  ordensm:number;
}

/**
 * Node for to-do item
 */
export class MenuParent {
    children: MenuParent[] =[];
    menu: Menu = {} as Menu;
    item: string = '';
    link?: string;
    caption?: string;
  }

  /** Flat to-do item node with expandable and level information */
  export class MenuChild {
    menu: Menu = {} as Menu;
    item: string = '';
    level: number = 0;
    expandable: boolean = false;
  }
// ['id', 'caption', 'link', 'target', 'permisos', 'padre', 'orden']
