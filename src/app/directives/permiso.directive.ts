import { Directive, Input, OnDestroy, OnInit, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { RbacService } from '../servicios/rbac.service';

@Directive({
  selector: '[appPermiso]'
})
export class PermisoDirective implements OnInit, OnDestroy {
  private _templateRef = inject(TemplateRef<unknown>);
  private _viewContainer = inject(ViewContainerRef);
  private _rbac = inject(RbacService);
  private _sub?: Subscription;
  private _hasView = false;

  @Input('appPermiso') permiso = '';

  ngOnInit(): void {
    if (!this.permiso) {
      this._viewContainer.clear();
      return;
    }

    const parts = this.permiso.split(':');
    const link = parts[0].trim();
    const action = parts.length > 1 ? parts[1].trim() : 'visibility';

    this._sub = this._rbac.load().subscribe(() => {
      const allow = this._rbac.isAdmin() || this._rbac.can(link, action);
      if (allow && !this._hasView) {
        this._viewContainer.createEmbeddedView(this._templateRef);
        this._hasView = true;
      } else if (!allow && this._hasView) {
        this._viewContainer.clear();
        this._hasView = false;
      }
    });
  }

  ngOnDestroy(): void {
    this._sub?.unsubscribe();
  }
}