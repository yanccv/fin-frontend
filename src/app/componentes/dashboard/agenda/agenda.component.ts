import { Component, OnInit, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { Agenda, Day } from '@interfaces/agenda/agenda';
import { AgendaService } from '@servicios/agenda.service';
import { AuthService } from '@servicios/auth.service';
import { RestApi } from '@interfaces/common/rest-api';

@Component({selector: 'app-agenda', templateUrl: './agenda.component.html', styleUrls: ['./agenda.component.scss']})
export class AgendaComponent implements OnInit {
    private formBuilder = inject(FormBuilder);
    private _snackBar = inject(MatSnackBar);
    private _agendaService = inject(AgendaService);
    private _authService = inject(AuthService);
 // @Pipe({name: 'MultiColByRowsPipe'})
    public agendaForm! : FormGroup;
    public agendas! : Agenda;
    private today! : Date;

    ngOnInit(): void {
        this.createForm();
        const userId = this._authService.getUserId() || null;
        this._agendaService.listActiva(userId).subscribe((data : RestApi) => {
            if (data.success) { // this.agendas = data.data as Agenda;
                const hoy = data.hoy!;
                const mounth = Number(hoy.substr(5, 2)) - 1;
                this.today = new Date(Number(hoy.substr(0, 4)), mounth, Number(hoy.substr(8, 2)));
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
        return this.agendaForm.controls['fechas'] as FormArray;
    }

    horasList(fechas: FormGroup) {
      return fechas.get('horas') as FormArray;
    }

    get horasFechasArray() {
        // return this.agendaForm.controls['fechas']['horas'] as FormArray;
        return this.fechasArray.get('horas') as FormArray;
    }

    createForm() {
        this.agendaForm = this.formBuilder.group({
            fechas: this.formBuilder.array([])
        });
    }

    save() {
        const formulario = this.agendaForm.getRawValue();
        formulario.fechas.filter((fecha: { fecha: string; horas: { check: boolean }[] }, index: number, arrayFormulario: object[]) => {
            arrayFormulario[index] = {
                fecha: fecha.fecha,
                horas: fecha.horas.filter((hora: { check: boolean }) => {
                    return hora.check === true;
                })
            }
        });
        this._agendaService.add(formulario, this._authService.getUserId()).subscribe((res) => {
            if (res.success) {
              this.openSnackBar(res.message, 'snack-bar-done');
            } else {
              this.openSnackBar(res.message, 'snack-bar-error');
            }
        })
    }

    createAgenda(fechas: Day[] | null, days = 5) {
        if (typeof this.today === 'undefined') return;
        const agenda = fechas ?? [];
        for (let i = 1; i <= days; i++) {
            const currentDate = this.getDateDay(i);
            const fechaForm = this.formBuilder.group({
                fecha: currentDate,
                horas: this.getHoursInDate(agenda, currentDate!)
            });
            this.fechasArray.push(fechaForm);
        }
    }

    maxDate(currentTime : Date) {
        const timeDay = new Date(currentTime);
        timeDay.setMinutes(30);
        return timeDay;
    }

    getHoursInDate(fechas: Day[], currentDate : Date) {
        const year = currentDate.getFullYear();
        const month = (`0${
            currentDate.getMonth() + 1
        }`).slice(-2); // add leading zero and get last 2 characters
        const day = (`0${
            currentDate.getDate()
        }`).slice(-2); // add leading zero and get last 2 characters
        const formattedDate = `${year}-${month}-${day}`;
        // Extraer las horas que vienen de la bd para dicha fecha
        const horaForm = new FormArray<FormGroup<{ hora: FormControl<Date | null>; check: FormControl<boolean | null>; ocupado: FormControl<boolean | null> }>>([]);
        const hoursInDateDefined: unknown[] = [];
        let checked = true;
        if (fechas.length > 0) {
            const fechaFound = fechas.filter((obj: Day) => {
                return String(obj.fecha).substring(0, 10) === formattedDate;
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
                const resultset = (JSON.parse(hoursInDateDefined[0] as string) as { hora: string; ocupado?: boolean }[]).filter((item) => item.hora.includes(timeDay.toISOString().substring(0, 13)));
                if (resultset.length > 0) {
                    hora = {
                        hora: new Date(resultset[0].hora),
                        ocupado: resultset[0].ocupado ?? false,
                        check: true
                    };
                }
            }
            horaForm.push(this.createHour(hora));
        }
        return horaForm;
    }

    createHour(hora: { hora: Date; check: boolean; ocupado: boolean }) {
        return this.formBuilder.group({
            hora: new FormControl(
                {value: hora.hora, disabled: hora.ocupado}
            ),
            check: new FormControl(
                {value: hora.check, disabled: hora.ocupado}
            ),
            ocupado: new FormControl(
                {value: hora.ocupado, disabled: true}
            )
        });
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
}
