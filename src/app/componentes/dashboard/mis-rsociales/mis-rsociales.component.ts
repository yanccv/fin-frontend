import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { URSocial } from "@interfaces/rsocial/rsocial";

import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { RsocialesService } from '@servicios/rsociales.service';
import { AuthService } from '@servicios/auth.service';
@Component({
  selector: 'app-rsociales',
  templateUrl: './mis-rsociales.component.html',
  styleUrls: ['./mis-rsociales.component.scss']
})
export class MisRsocialesComponent implements OnInit {
    public rsocialesForm! : UntypedFormGroup;
    public panelOpenState = false;
    public publishSession! : MatTableDataSource < URSocial >;
    public listRSS! : URSocial[];

    constructor(
      private formBuilder : UntypedFormBuilder,
      private _snackBar : MatSnackBar,
      private _rss : RsocialesService,
      private _authService : AuthService
    ) {}

    ngOnInit(): void {
        this.rsocialesForm = this.formBuilder.group({
          'rss': this.formBuilder.array([])
        });
        this._rss.listRssByUser().subscribe((res) => {
            if (res.success) {
              this.listRSS = <URSocial[]> res.data;
              Object.values(this.listRSS).forEach(valrs => {
                  if (Object.values(valrs.url).length == 0) {
                      valrs.url = {
                          idrsocial: 0,
                          idusuario: this._authService.getUserId(),
                          url: '',
                          estatus: 1
                      };
                  }
                  const itemRSS = this.formBuilder.group({
                      id: valrs.id,
                      nombre: valrs.nombre,
                      icon: valrs.icon,
                      Url: this.formBuilder.array(
                          [this.createUrlRs(valrs.url)]
                      )
                  });
                  this.rssList.push(itemRSS);
              });
            } else {
              this.openSnackBar(['Fallo la Carga de las Redes Sociales'], 'snack-bar-error');
            }
        });
    }

    createUrlRs(url : any) {
        return this.formBuilder.group({
            idrsocial: url.idrsocial,
            idusuario: url.idusuario,
            url: [
                url.url, Validators.pattern('(https?://)([\\da-z.-]+)\\.([a-z.]{2,6})[/\\wáéíóúÁÉÍÓÚñÑ .-]*/?')
            ],
            estatus: url.estatus
        });
    }

    get rssList() {
      return this.rsocialesForm.get('rss') as UntypedFormArray;
    }

    rssUrlList(rss: any) {
      return rss.controls.Url as UntypedFormArray;
    }

    save() {
        if (this.rsocialesForm.valid) {
          // console.log(this.rsocialesForm.value);

            // const formnew = (this.rssList.value).filter((item: any) => {
            //   console.log({"item": item});

            // });
            const formnew = (this.rssList.value).filter((item: any) => item.Url[0].url.length > 0 || item.Url[0].idrsocial != 0);
            this._rss.updateRSS(formnew).subscribe((data) => {
                if (data.success) {
                    this.openSnackBar([data.message], 'snack-bar-done');
                } else {
                    console.log('Mal');
                     this.openSnackBar([data.message], 'snack-bar-error');
                }
            })
            console.log(formnew);
        } else {
            console.log('Invalido');
        }
    }

        /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
        openSnackBar(message : Array < Object >, classcss : string) {
          this._snackBar.openFromComponent(SnackBarComponent, {
              duration: 5000,
              data: message,
              panelClass: [classcss]
          });
      }
}
