import { Directive, Input, OnInit, TemplateRef, ViewContainerRef, Inject } from '@angular/core';
import { RbacService } from '../servicios/rbac.service';

@Directive({
  selector: '[appPermiso]'
})
export class PermisoDirective implements OnInit {
  constructor(
    private _templateRef: TemplateRef<unknown>,
    private _viewContainer: ViewContainerRef,
    @Inject(RbacService) private _rbac: RbacService
  ) {}

  @Input('appPermiso') permiso = '';

  ngOnInit(): void {
    if (!this.permiso) {
      this._viewContainer.clear();
      return;
    }

    const parts = this.permiso.split(':');
    const link = parts[0].trim();
    const action = parts.length > 1 ? parts[1].trim() : 'visibility';

    const allow = this._rbac.isAdmin() || this._rbac.can(link, action);

    if (allow) {
      this._viewContainer.createEmbeddedView(this._templateRef);
    } else {
      this._viewContainer.clear();
    }
  }
}