import { Component, DestroyRef, Injectable, inject } from '@angular/core';

import { SelectionModel } from '@angular/cdk/collections';
import { FlatTreeControl } from '@angular/cdk/tree';
import { MatTreeFlatDataSource, MatTreeFlattener } from '@angular/material/tree';
import { BehaviorSubject } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MenuParent, MenuChild, Menu } from '@interfaces/menu/menu';

import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { PerfilesService } from '@servicios/perfiles.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MenusService } from '@servicios/menus.service';
import { Perfil } from '@interfaces/perfil/perfil';

interface MenuWithSubMenu extends Menu {
  subMenu: MenuWithSubMenu[];
}

const TREE_DATA: Record<string, unknown> = {
  Groceries: {
    'Almond Meal flour': null,
    'Organic eggs': null,
    'Protein Powder': null,
    Fruits: {
      Apple: null,
      Berries: ['Blueberry', 'Raspberry'],
      Orange: null,
    },
  },
  Reminders: ['Cook dinner', 'Read the Material Design spec', 'Upgrade Application to Angular'],
};

/**
 * Checklist database, it can build a tree structured Json object.
 * Each node in Json object represents a to-do item or a category.
 * If a node is a category, it has children items and new items can be added under the category.
 */
@Injectable()
export class ChecklistDatabase {
  dataChange = new BehaviorSubject<MenuParent[]>([]);

  get data(): MenuParent[] {
    return this.dataChange.value;
  }

  constructor() {
    this.initialize();
  }

  initialize() {
    // Build the tree nodes from Json object. The result is a list of `TodoItemNode` with nested
    //     file node as children.
    const data = this.buildFileTree(TREE_DATA, 0);

    console.log('data in initialize',data);


    // Notify the change.
    this.dataChange.next(data);
  }

  /**
   * Build the file structure tree. The `value` is the Json object, or a sub-tree of a Json object.
   * The return value is the list of `TodoItemNode`.
   */
  buildFileTree(obj: Record<string, unknown>, level: number): MenuParent[] {
    return Object.keys(obj).reduce<MenuParent[]>((accumulator, key) => {
      const value = obj[key];
      const node = new MenuParent();
      node.item = key;

      if (value != null) {
        if (typeof value === 'object') {
          node.children = this.buildFileTree(value as Record<string, unknown>, level + 1);
        } else {
          node.item = String(value);
        }
      }

      return accumulator.concat(node);
    }, []);
  }

  /** Add an item to to-do list */
  insertItem(parent: MenuParent, name: string) {
    if (parent.children) {
      parent.children.push({item: name} as MenuParent);
      this.dataChange.next(this.data);
    }
  }

  updateItem(node: MenuParent, name: string) {
    node.item = name;
    this.dataChange.next(this.data);
  }
}

@Component({
  selector: 'app-tree-menu',
  templateUrl: './tree-menu.component.html',
  styleUrls: ['./tree-menu.component.scss'],
  providers: [ChecklistDatabase]
})
export class TreeMenuComponent  {
private _database = inject(ChecklistDatabase);
private _perfilesService = inject(PerfilesService);
data = inject(MAT_DIALOG_DATA);
_dialogRef = inject<MatDialogRef<TreeMenuComponent>>(MatDialogRef);
_dialog = inject(MatDialog);
private _snackBar = inject(MatSnackBar);
_formBuilder = inject(FormBuilder);
_menuService = inject(MenusService);


/** Map from flat node to nested node. This helps us finding the nested node to be modified */
flatNodeMap = new Map<MenuChild, MenuParent>();

/** Map from nested node to flattened node. This helps us to keep the same object for selection */
nestedNodeMap = new Map<MenuParent, MenuChild>();

/** A selected parent node to be inserted */
selectedParent: MenuChild | null = null;

/** The new item's name */
newItemName = '';

treeControl: FlatTreeControl<MenuChild>;

treeFlattener: MatTreeFlattener<MenuParent, MenuChild>;

dataSource: MatTreeFlatDataSource<MenuParent, MenuChild>;

/** The selection for checklist */
checklistSelection = new SelectionModel<MenuChild>(true /* multiple */);

public perfiles: Perfil[] = [];
public menuForm: FormGroup;
  public listMenu: Menu[] = [];

  public labelButton = 'Agregar';

  public newMenu = 1;

  private destroyRef = inject(DestroyRef);

constructor() {
  const _database = this._database;
  const data = this.data;

  this.treeFlattener = new MatTreeFlattener(this.transformer, this.getLevel, this.isExpandable, this.getChildren);
  this.treeControl = new FlatTreeControl<MenuChild>(this.getLevel, this.isExpandable);
  this.dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

  _database.dataChange.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
    this.dataSource.data = data;
  });

  this._perfilesService.getMenus(this.data)
  .subscribe( (res) => {
      if (res.success) {
          this.perfiles = res.data;
      } else {
          this.openSnackBar(res.message, 'snack-bar-error');
      }
  });

  this._menuService.list().subscribe((res) => {
    if (res.success) {

        const menuData = res.data as MenuWithSubMenu[];
        menuData.forEach((item: MenuWithSubMenu) => {
            console.log('data', res.data);
            if (Number(item.ordensm)  === 0) {
                const subMenu = menuData.filter((itemSM: MenuWithSubMenu) => itemSM.padre && Number(itemSM.padre.id) === Number(item.id));
                item.subMenu = subMenu.length > 0 ? subMenu : [];
                console.log('Es un Menu ', item, 'y los SubMenus Son:', subMenu);
                this.listMenu.push(item);
            }
        })
        console.log('Menu Cargados',this.listMenu);

    }
  })

this.menuForm = this._formBuilder.group({
    id: '',
    caption: '',
    permisosp: this._formBuilder.array([]),
    permisosm: this._formBuilder.array([])
});



    console.log('data Recibida', data);

}

  getLevel = (node: MenuChild) => node.level;

  isExpandable = (node: MenuChild) => node.expandable;

  getChildren = (node: MenuParent): MenuParent[] => node.children;

  hasChild = (_: number, _nodeData: MenuChild) => _nodeData.expandable;

  hasNoContent = (_: number, _nodeData: MenuChild) => _nodeData.item === '';

  /**
   * Transformer to convert nested node to flat node. Record the nodes in maps for later use.
   */
  transformer = (node: MenuParent, level: number) => {
    const existingNode = this.nestedNodeMap.get(node);
    const flatNode = existingNode && existingNode.item === node.item
        ? existingNode
        : { item: '', level: 0, expandable: false} as MenuChild;
    flatNode.item = node.item;
    flatNode.level = level;
    flatNode.expandable = !!node.children?.length;
    this.flatNodeMap.set(flatNode, node);
    this.nestedNodeMap.set(node, flatNode);
    return flatNode;
  }

  /** Whether all the descendants of the node are selected. */
  descendantsAllSelected(node: MenuChild): boolean {
    const descendants = this.treeControl.getDescendants(node);
    const descAllSelected = descendants.length > 0 && descendants.every(child => {
      return this.checklistSelection.isSelected(child);
    });
    return descAllSelected;
  }

  /** Whether part of the descendants are selected */
  descendantsPartiallySelected(node: MenuChild): boolean {
    const descendants = this.treeControl.getDescendants(node);
    const result = descendants.some(child => this.checklistSelection.isSelected(child));
    return result && !this.descendantsAllSelected(node);
  }

  /** Toggle the to-do item selection. Select/deselect all the descendants node */
  todoItemSelectionToggle(node: MenuChild): void {
    this.checklistSelection.toggle(node);
    const descendants = this.treeControl.getDescendants(node);
    if (this.checklistSelection.isSelected(node)) {
      this.checklistSelection.select(...descendants);
    } else {
      this.checklistSelection.deselect(...descendants);
    }

    // Force update for the parent
    descendants.forEach(child => this.checklistSelection.isSelected(child));
    this.checkAllParentsSelection(node);
  }

  /** Toggle a leaf to-do item selection. Check all the parents to see if they changed */
  todoLeafItemSelectionToggle(node: MenuChild): void {
    this.checklistSelection.toggle(node);
    this.checkAllParentsSelection(node);
  }

  /* Checks all the parents when a leaf node is selected/unselected */
  checkAllParentsSelection(node: MenuChild): void {
    let parent: MenuChild | null = this.getParentNode(node);
    while (parent) {
      this.checkRootNodeSelection(parent);
      parent = this.getParentNode(parent);
    }
  }

  /** Check root node checked state and change it accordingly */
  checkRootNodeSelection(node: MenuChild): void {
    const nodeSelected = this.checklistSelection.isSelected(node);
    const descendants = this.treeControl.getDescendants(node);
    const descAllSelected = descendants.length > 0 && descendants.every(child => {
      return this.checklistSelection.isSelected(child);
    });
    if (nodeSelected && !descAllSelected) {
      this.checklistSelection.deselect(node);
    } else if (!nodeSelected && descAllSelected) {
      this.checklistSelection.select(node);
    }
  }

  /* Get the parent node of a node */
  getParentNode(node: MenuChild): MenuChild | null {
    const currentLevel = this.getLevel(node);

    if (currentLevel < 1) {
      return null;
    }

    const startIndex = this.treeControl.dataNodes.indexOf(node) - 1;

    for (let i = startIndex; i >= 0; i--) {
      const currentNode = this.treeControl.dataNodes[i];

      if (this.getLevel(currentNode) < currentLevel) {
        return currentNode;
      }
    }
    return null;
  }

  /** Select the category so we can insert the new item. */
  addNewItem(node: MenuChild) {
    const parentNode = this.flatNodeMap.get(node);
    this._database.insertItem(parentNode!, '');
    this.treeControl.expand(node);
  }

  /** Save the node to database */
  saveNode(node: MenuChild, itemValue: string) {
    const nestedNode = this.flatNodeMap.get(node);
    this._database.updateItem(nestedNode!, itemValue);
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

  save() {
    console.log(this.checklistSelection.selected);

  }

}
