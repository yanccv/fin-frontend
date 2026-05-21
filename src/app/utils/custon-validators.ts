//import { Validators, AbstractControl, ValidationErrors} from '@angular/forms';
import { AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';

export class CustonValidator {

    static minLenghtName: number = 3;
    static maxLenghtName: number = 15;
    static nameValidator: Object = {
        minLength: 3,
        maxLength: 15,
        required: true,
        regexp: '([A-Za-záéíóíÁÉÍÓÚñÑ ])'
    };

    static isMail(control: AbstractControl) {
        let EMAIL_REGEXP = /^[a-z0-9!#$%&'*+\/=?^_`{|}~.-]+@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*$/i;
        let campo = control.value;

        // if (campo === '') {
        //     return { isMail: 'Campo Invalido' };
        // }
        // if (campo.length < 3 || campo.length > 70) {
        //     return { isMail: 'Longitud Invalida, Min 3, Max 70' };
        // }
        return EMAIL_REGEXP.test(campo) ? null : { isMail: ' No Cumple con el Formato Valido'};
    }

    static isName(control: AbstractControl) {
        let NAME_REGEXP = /^[a-zA-ZñÑÁÉÍÓÚÀÈÌÒÙÂÊÎÔÛáéíóúàèìòùâêîôû ]+$/i;
        let campo = control.value;

        return NAME_REGEXP.test(campo) ? null : { pattern: { 'requiredPattern': NAME_REGEXP.toString().replace('/', ''), actualValue: campo }};
    }

    static isAutocomplete(fieldName: string): ValidatorFn {
      return (control: AbstractControl): ValidationErrors | null => {

        const field = control.value;
        if (!field) {
          return null;
        }
        if (field && typeof field === 'object') {
          if (field.id!== undefined || field.id === null) {
            return null;
          }
        }
        return { isAutocomplete: 'Seleccione '+ fieldName };
      }
    }

}
