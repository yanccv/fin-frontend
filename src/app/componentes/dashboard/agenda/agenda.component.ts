import {Component, OnInit } from '@angular/core';
import { UntypedFormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { Agenda } from '@interfaces/agenda/agenda';
import { AgendaService } from '@servicios/agenda.service';

@Component({selector: 'app-agenda', templateUrl: './agenda.component.html', styleUrls: ['./agenda.component.scss']})
export class AgendaComponent implements OnInit { // @Pipe({name: 'MultiColByRowsPipe'})
    public agendaForm! : UntypedFormGroup;
    public agendas! : Agenda;
    private today! : Date;
    constructor(private formBuilder : UntypedFormBuilder, private _snackBar : MatSnackBar, private _agendaService : AgendaService,
    // private datePipe: DatePipe
    ) {}

    ngOnInit(): void {
        this.createForm();
        this._agendaService.listActiva(JSON.parse(localStorage.getItem('userInfo')!).id).subscribe((data : any) => {
            if (data.success) { // this.agendas = data.data as Agenda;
                let mounth = data.hoy.substr(5, 2) - 1;
                this.today = new Date(data.hoy.substr(0, 4), mounth, data.hoy.substr(8, 2));
                this.createAgenda(data.data)
            }
        })
    }

    getDateDay(days : number) {
        if (typeof this.today !== 'undefined' && days >= 0) {
            const currentDay = new Date(this.today);
            currentDay.setDate(this.today.getDate() + days);
            return currentDay;
        }
        return this.today;
    }

    get fechasArray() {
        return this.agendaForm.controls['fechas'] as UntypedFormArray;
    }

    horasList(fechas: any) {
      return fechas.get('horas') as UntypedFormArray;
    }

    get horasFechasArray() {
        // return this.agendaForm.controls['fechas']['horas'] as FormArray;
        return this.fechasArray.get('horas') as UntypedFormArray;
    }

    createForm() {
        this.agendaForm = this.formBuilder.group({
            fechas: this.formBuilder.array([])
        });
    }

    save() {
        const formulario = this.agendaForm.getRawValue();
        formulario.fechas.filter((fecha: any, index: number, arrayFormulario: Object[]) => {
            arrayFormulario[index] = {
                fecha: fecha.fecha,
                horas: fecha.horas.filter((hora:any) => {
                    return hora.check === true;
                })
            }
        });
        this._agendaService.add(formulario, JSON.parse(localStorage.getItem('userInfo')!).id).subscribe((res) => {
            if (res.success) {
              this.openSnackBar(res.message, 'snack-bar-done');
            } else {
              this.openSnackBar(res.message, 'snack-bar-error');
            }
        })
    }

    createAgenda(fechas: any, days = 5) {
        if (typeof this.today !== 'undefined') {
          for (let i = 1; i <= days; i++) {
              let currentDate = this.getDateDay(i);
              const year = currentDate!.getFullYear();
              const month = (`0${
                  currentDate!.getMonth() + 1
              }`).slice(-2); // add leading zero and get last 2 characters
              const day = (`0${
                  currentDate!.getDate()
              }`).slice(-2); // add leading zero and get last 2 characters
              const formattedDate = `${year}/${month}/${day}`;
              const fechaForm = this.formBuilder.group({
                  fecha: currentDate,
                  horas: this.getHoursInDate(fechas, currentDate!)
              });
              this.fechasArray.push(fechaForm);
          }
        }
    }

    maxDate(currentTime : Date) {
        let timeDay = new Date(currentTime);
        timeDay.setMinutes(30);
        return timeDay;
    }

    getHoursInDate(fechas:any, currentDate : Date) {
        const year = currentDate.getFullYear();
        const month = (`0${
            currentDate.getMonth() + 1
        }`).slice(-2); // add leading zero and get last 2 characters
        const day = (`0${
            currentDate.getDate()
        }`).slice(-2); // add leading zero and get last 2 characters
        const formattedDate = `${year}-${month}-${day}`;
        // Extraer las horas que vienen de la bd para dicha fecha
        const hora = [];
        const horaForm = this.formBuilder.array([]);
        const hoursInDateDefined: any = [];
        let checked = true;
        if (fechas.length > 0) {
            const fechaFound = fechas.filter((obj: any) => {
                return obj.fecha === formattedDate;
            });
            if (fechaFound.length > 0) {
                hoursInDateDefined.push(fechaFound[0].horas);
                checked = false;
            }
        }

        for (let i = 6; i < 18; i++) {
            const timeDay = new Date(currentDate);
            timeDay.setHours(i);
            if (i < 8 || (i > 11 && i < 14)) {
                checked = false;
            }
            let hora = {
                hora: timeDay,
                check: checked,
                ocupado: false
            };
            if (typeof hoursInDateDefined !== 'undefined' && hoursInDateDefined.length > 0) {
                const resultset = JSON.parse(hoursInDateDefined[0]).filter((item:any) => item.hora.includes(timeDay.toISOString().substring(0, 13)));
                if (resultset.length > 0) {
                    hora = {
                        hora: new Date(resultset[0].hora),
                        ocupado: typeof resultset[0].ocupado == undefined ? false : resultset[0].ocupado,
                        check: true
                    };
                }
            }
            horaForm.push(this.createHour(hora));
        }
        return horaForm;
    }

    createHour(hora: any) {
        return this.formBuilder.group({
            hora: new UntypedFormControl(
                {value: hora.hora, disabled: hora.ocupado}
            ),
            check: new UntypedFormControl(
                {value: hora.check, disabled: hora.ocupado}
            ),
            ocupado: new UntypedFormControl(
                {value: hora.ocupado, disabled: true}
            )
        });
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
