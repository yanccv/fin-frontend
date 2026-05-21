import { UntypedFormArray, UntypedFormGroup } from '@angular/forms';
import { ErrorType, ErrorForm, FieldForm } from '../interfaces/common/error-validator';

export function calculateErrors(
    form: UntypedFormGroup | UntypedFormArray,
    fields: Array<Object>
) {
    let errors: ErrorForm[] = [];
    const typeErrors: ErrorType[] = [
        { type: 'required', message: 'No puede ser nulo' },
        { type: 'minlength', message: 'Longitud minima' },
        { type: 'maxlength', message: 'Longitud maxima' },
        { type: 'min', message: 'Valor Minimo' },
        { type: 'max', message: 'Valor Maximo' },
        { type: 'pattern', message: 'Formato invalido' },
        { type: 'email', message: 'No cumple con el formato de un correo electronico' },
        { type: 'isAutocomplete', message: 'Seleccione una opcion valida' },
    ];

    //  Recorrido de los Controles del Formulario
    Object.keys(form.controls).forEach((fieldName) => {

      const control = form.get(fieldName);
      const fieldInfo: FieldForm | undefined =  fields.find((campo: any) => campo.field === fieldName) as FieldForm;

      let fieldLabel: string = '';
      if (typeof fieldInfo === 'undefined') {
          console.log('Campo: [',  fieldName, '] no definido en los alias del form' );
      } else {
        fieldLabel = ' <strong>' + fieldInfo.alias + '</strong> ';
      }

      //  Recorriendo los errores del formulario
      if (control?.errors != null) {
        Object.entries(control?.errors).forEach(([errorKey, Error]) => {
          let param = 0;
          let messageType = null;
          let messageError = null ;

          switch (errorKey) {
            case 'minlength':
            case 'maxlength':
              param = Error.requiredLength;
            break;
            case 'min':
              param = Error.min;
            break;
            case 'max':
              param = Error.max;
            break;
            case 'pattern':
                messageError = fieldInfo.message;
            break;
            default:
                break;
          }
          console.log('Error Key:', errorKey, ' Campo:', fieldName);


          messageType = typeErrors.find( (errorType) => {
            return errorType.type === errorKey ? errorType.message : null;
          })?.message + (param > 0 ? ' [' + param.toString() + ']' : '')

          //  Validacion especial para los Captcha, verificar que el nombre coincida
          if (fieldName === 'recaptchaReactive' && errorKey == 'required') {
            messageType = fieldInfo.message;
          }

          if (messageType !== null) {
            errors.push({
              controlName: fieldName,
              errorName: errorKey,
              errorValue: param > 0 ? ' [' + param.toString() + ']' : '',
              message: fieldLabel +  messageType + (messageError === null ? '' : ', ' + messageError),
            });
          }
        });
      }
    })

    // This removes duplicates
    errors = errors.filter(
        (error, index, self) =>
            self.findIndex((t) => {
                return (
                    t.controlName === error.controlName &&
                    t.errorName === error.errorName
                );
            }) === index
    );

    return errors;
}


function limpiarEspacios(campo: any) {
  return campo.replace(/^\s+|\s+$/g, '');
}
