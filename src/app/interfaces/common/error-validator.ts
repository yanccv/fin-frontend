export interface ErrorValidator {
  controlName: string;
  errorName: string;
  errorValue: string | number;
}

export interface FieldForm {
  field: string;
  alias: string;
  message?: string;
}

 export interface ErrorType {
  type: string,
  message: string
 }

 export interface ErrorForm {
  controlName: string;
  errorName: string;
  errorValue: string;
  message: string;
 }
