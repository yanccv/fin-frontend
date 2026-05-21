import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { SelectionModel } from '@angular/cdk/collections';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';
import { IPayPalConfig, ICreateOrderRequest } from 'ngx-paypal';

// import { PublishSession } from 'src/app/interfaces/session/publish-session';
import { DetailsSession } from 'src/app/interfaces/session/details-session';

// Servicios
import { SessionsService } from '@servicios/sessions.service';
import { PaymentService } from '@servicios/payment.service';

// Interfaces
import { Course } from 'src/app/interfaces/course/course';
import { environment } from 'src/environments/environment';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { AuthService } from '@servicios/auth.service';

@Component({
  selector: 'app-payment-pending',
  templateUrl: './payment-pending.component.html',
  styleUrls: ['./payment-pending.component.scss']
})
export class PaymentPendingComponent implements OnInit {

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  public coursesList!: Course[];
  public displayedColumns: string[] = ['select', 'id', 'name', 'modulo', 'costo'];
  public coursesListSource!: MatTableDataSource<Course> ;
  public selection = new SelectionModel<Course>(true, []);
  public payPalConfig!: IPayPalConfig;
  public subscribe: any = {} ;
  total:number = 0;

  constructor(
    private _sessionService: SessionsService,
    public _dialog: MatDialog,
    private _payService: PaymentService,
    private _snackBar: MatSnackBar,
    private _authService: AuthService
  ) {
    this.subscribe = JSON.parse(localStorage.getItem('subscribe')!);
    console.log({'DataIn': this.subscribe});

    let idUsuario = this._authService.getUserId();

    this._sessionService.getSessions(this.subscribe.id, 0).subscribe( (data) => {
      this.coursesListSource = new MatTableDataSource<Course>(data.data as Course[]);
      this.coursesListSource.paginator = this.paginator;
      this.coursesListSource.sort = this.sort;
      // Se agrega a los select
      Object.values(this.coursesListSource.data).forEach(val => {
        this.selection.select(val);
      });
    });
  }

  ngOnInit(): void {
    this.masterToggle();
    this.initConfig();
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = typeof this.coursesListSource == 'undefined' ? 0 : this.coursesListSource.data.length ;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    this.isAllSelected() ?
        this.selection.clear() :
        this.coursesListSource.data.forEach(row => this.selection.select(row));
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: Course): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.id}`;
  }

  /**
   *
   * @returns total de la monto
   */
  totalPrice(): number {
    return this.selection.selected.map(c => c.costo).reduce((acc, value) => Number(acc) + Number(value), 0);
  }

  /**
   * Configuracion del pago con paypal
   */
  private initConfig(): void {
    this.payPalConfig = {
        currency: 'USD',
        clientId: environment.paypalClientId,
        createOrderOnClient: (data: any) => < ICreateOrderRequest > {
            intent: 'CAPTURE',
            purchase_units: [{
                amount: {
                    currency_code: 'USD',
                    value: this.totalPrice().toString(),
                    breakdown: {
                        item_total: {
                            currency_code: 'USD',
                            value: this.totalPrice().toString()
                        }
                    }
                },
                items: this.getItems()
            }]
        },
        advanced: {
            commit: 'true'
        },
        style: {
            label: 'paypal',
            layout: 'vertical'
        },
        onApprove: (data: any, actions: any) => {
            console.log('onApprove - transaction was approved, but not authorized', data, actions);
            actions.order.get().then((details:any) => {
                console.log('onApprove - you can get full order details inside onApprove: ', details);
            });

        },
        onClientAuthorization: (data:any) => {
            console.log('onClientAuthorization - you should probably inform your server about completed transaction at this point', data);
            this._payService.registerPayment(data).subscribe((data:any) => {
              console.log(data);
            });
            // this.showSuccess = true;
        },
        onCancel: (data: any, actions: any) => {
            console.log('OnCancel', data, actions);
            // this.showCancel = true;
        },
        onError: (err: any) => {
            console.log('OnError', err);
            // this.showError = true;
        },
        onClick: (data: any, actions: any) => {
            console.log('onClick', data, actions);
            // this.resetStatus();
        }
    };
  }

  /**
   * obtener los elementos seleccionados para pagar
   * @returns array con los elementos seleccionados a pagar
   */
  getItems(): any[] {
    const items: any[] = [];
    let item: {};
    this.selection.selected.forEach((course: Course) => {
      item = {
        name: course.title,
        quantity: 1,
        // category: course.category_name,
        unit_amount: {
          value: course.costo,
          currency_code: 'USD'
        }
      }
      items.push(item);
    })
    return items;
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
