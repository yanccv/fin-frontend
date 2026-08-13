import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';
import { Router } from '@angular/router';

import { UniversitiesService } from './../../../services/universities.service';

import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackBarComponent } from '../../common/snack-bar/snack-bar.component';

import { calculateErrors } from './../../../utils/get-error-validators';

import { Usuario } from './../../../interfaces/usuario/usuario';
import { safeLocalStorage } from '@utils/platform';

@Component({
  selector: 'app-universities',
  templateUrl: './universities.component.html',
  styleUrls: ['./universities.component.scss']
})
export class UniversitiesComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private _snackBar = inject(MatSnackBar);
  private _universitiesService = inject(UniversitiesService);
  private _router = inject(Router);


  public fields: object[] = [
    { field: 'id', alias: 'ID'},
    { field: 'rif', alias: 'RIF'},
    { field: 'nombre', alias: 'Nombre'},
    { field: 'siglas', alias: 'Siglas'},
    { field: 'tipo', alias: 'Tipo'},
    { field: 'direccion', alias: 'Direccion'},
    { field: 'logo', alias: 'Logo'},
    { field: 'decreto', alias: 'Decreto'},
    { field: 'idUsuario', alias: 'User'}
  ];
  public UniversityForm: FormGroup;
  public hide = true;
  public userInfo: Usuario;
  public srcResult; 

  constructor() {
    const stored = safeLocalStorage.getItem('userInfo');
    this.userInfo = stored ? JSON.parse(stored) : {} as Usuario;
  }

  ngOnInit(): void {
    this.UniversityForm = this.formBuilder.group({
      id: [''],
      rif: ['', Validators.required],
      nombre: ['',  [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9!$%&*+ ]+$")
      ]],
      siglas: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9!$%&*+]+$")
      ]],
      tipo: ['', [
        Validators.required,
        Validators.minLength(1),
        Validators.maxLength(2),
        Validators.pattern("^[a-zA-Z0-9!$%&*+]+$")
      ]
      ],
      direccion: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9!$%&*+ ]+$")
      ]
      ],
      logo: ['', [
        // Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9!$%&*+]+$")
      ]
      ],
      decreto: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(20),
        Validators.pattern("^[a-zA-Z0-9!$%&*+ ]+$")
      ]
      ],
      idUsuario: [this.userInfo.id, [Validators.required]
      ],
    });
  }

  /**
   * Funcion para seleccionar la imagen del logo
   * @param event 
   */
  onFileChange(event) {
    const reader = new FileReader();   
    if(event.target.files && event.target.files.length) {
      const [file] = event.target.files;
      reader.readAsDataURL(file);    
      reader.onload = () => {
        this.UniversityForm.patchValue({
          logo: reader.result
        });        
      };
    }
  }

  save() {
    console.log(this.UniversityForm.value);
    if (this.UniversityForm.valid) {
      this._universitiesService.saveUniversity(this.UniversityForm)
      .subscribe(
        data => {
          if (data.success) {
            this.openSnackBar(data.message, 'snack-bar-done');
          } else {
            this.openSnackBar(data.message, 'snack-bar-error');
          }          
        },
        error => {
          console.log(error);
        }
      );
    } else {
      const errors = calculateErrors(this.UniversityForm, this.fields);
      const message = errors.map(error => error.message);
      this.openSnackBar(message, 'snack-bar-error');
    }

  }

  openSnackBar(message: string[] | undefined, classcss: string) {
    this._snackBar.openFromComponent(SnackBarComponent, {
      duration: 5000,
      data: message,
      panelClass: [classcss],
    });
  }

}
