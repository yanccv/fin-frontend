

export interface Menu extends MenuView {
    link?: string;
    target?: string;
    permisos: string;
    estatus: number;
    idpadre?: number | null;
    parents?: Menu[];
}

export interface MenuView {
  id:number;
  idmenu?:number;
  caption:string;
  permisosm?:string;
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
    item = '';
    link?: string;
    caption?: string;
  }

  /** Flat to-do item node with expandable and level information */
  export class MenuChild {
    menu: Menu = {} as Menu;
    item = '';
    level = 0;
    expandable = false;
  }
// ['id', 'caption', 'link', 'target', 'permisos', 'padre', 'orden']
