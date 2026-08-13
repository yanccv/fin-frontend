import { Component, DestroyRef, inject, OnInit, ViewChild, ElementRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Publicidad } from '@interfaces/publicity/publicidad';
import { PublicidadService } from '@servicios/publicidad.service';
import { CategoriasService } from '@servicios/categorias.service';
import { SubcategoriasService } from '@servicios/subcategorias.service';
import { PublicidadPrecioService } from '@servicios/publicidad-precio.service';
import { Observable } from 'rxjs';
import { Categoria } from '@interfaces/categoria/categoria';
import { Subcategoria } from '@interfaces/categoria/subcategoria';
import { PublicidadPrecioFormateado } from '@interfaces/publicity/publicidad-precio';
import { map, startWith } from 'rxjs/operators';
import { calculateErrors } from 'src/app/utils/get-error-validators';
import { SnackBarComponent } from '@componentes/common/snack-bar/snack-bar.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '@entornos/environment';
import { CustonValidator } from '@utils/custon-validators';
import { isBrowser } from '@utils/platform';
import { IPayPalConfig } from 'ngx-paypal';
import { PaymentService } from '@servicios/payment.service';

@Component({
  selector: 'app-publicidad',
  templateUrl: './publicidad.component.html',
  styleUrls: ['./publicidad.component.scss']
})
export class PublicidadComponent implements OnInit {
  private _fb = inject(FormBuilder);
  private _publicidadService = inject(PublicidadService);
  private _categoriasService = inject(CategoriasService);
  private _subcategoriasService = inject(SubcategoriasService);
  private _publicidadPrecioService = inject(PublicidadPrecioService);
  private _snackBar = inject(MatSnackBar);
  private _payService = inject(PaymentService);
  dialogRef = inject<MatDialogRef<PublicidadComponent>>(MatDialogRef, { optional: true });
  data = inject<Publicidad>(MAT_DIALOG_DATA, { optional: true });

  @ViewChild('fileInput') fileInput!: ElementRef;
  @ViewChild('previewContainer') previewContainer!: ElementRef;

  public selectedFiles: File[] = [];
  public selectedPrice!: PublicidadPrecioFormateado;
  public previews: string[] = [];
  public invalidFiles: { file: File; error: string }[] = [];
  public form!: FormGroup;
  public edit = false;
  public dialog = false;

  public dataTypePublicity!: string;

  public categoryList!: Categoria[];
  public filteredCategory$!: Observable < Categoria[] >;

  public subCategoryList!: Subcategoria[];
  public filteredSubCategory$!: Observable < Subcategoria[] >;

  public priceList!: PublicidadPrecioFormateado[];
  public filteredPrice$!: Observable<PublicidadPrecioFormateado[]>;
  private isBackspacePrice = false;
  private isBackspaceCategoria = false;
  private isBackspaceSubCategoria = false;
  public isSaved = false;
  public payPalConfig!: IPayPalConfig;
  private destroyRef = inject(DestroyRef);

  public fields : object[] = [
      {   field: 'titulo',        alias: 'Titulo' },
      {   field: 'subtitulo',     alias: 'Subtitulo' },
      {   field: 'info',          alias: 'Informacion' },
      {   field: 'link',          alias: 'Link' },
      {   field: 'contacto',      alias: 'Contacto' },
      {   field: 'idcategoria',   alias: 'Categoria' },
      {   field: 'idsubcategoria',alias: 'Subcategoria' },
      {   field: 'idppublicidad', alias: 'Precio' },
      {   field: 'idusuario',     alias: 'Usuario' },
      {   field: 'imagen',        alias: 'Archivos de la Publicacion' },
  ];

  public itemPublicidadAdds: Publicidad[] = [];

  constructor() {
    const data = this.data;

    if (this.dialogRef) {
      this.dialog = true;
    }

  }

  ngOnInit(): void {
    this.createForm();
    this.loadDropdownData();
    if (this.data) {
      this.edit = true;
      this.setValuesForm(this.data);
      this.dataTypePublicity = this.data.typePublicity!;
    }
    this.updateConditionalValidators();

    this.form.get('idppublicidad')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(idppublicidad => {
      console.log({idp:this.form.get('idppublicidad')?.value});

      if (idppublicidad !== null  && typeof idppublicidad === 'object') {
        this.selectedPrice = idppublicidad;
        console.log({idppublicidad: idppublicidad, line: '87'});

        if (idppublicidad && idppublicidad.descripcion!.includes('Clasificado')) {
          this.dataTypePublicity = 'Clasificado';
        } else {
          this.dataTypePublicity = 'Banner';
        }
        this.updateConditionalValidators();
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        this.selectedPrice = null as any;
      }

    });

    this.form.get('idcategoria')?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(idcategoria => {

      if (idcategoria !== null && idcategoria !== undefined && typeof idcategoria === 'object') {
        this._subcategoriasService.getByCategoria(idcategoria.id)
        .subscribe((res) => {
          this.subCategoryList = res.data;
          if (this.edit === false) {
            this.form.get('idsubcategoria')?.setValue(null);
          }
          this.form.get('idsubcategoria')?.enable();
          this.filteredSubCategory$ = this.form.get('idsubcategoria')!.valueChanges.pipe(
            startWith(''),
            map(value => (!value ? '' : (typeof value === 'string' ? value : value?.subcategoria))),
            map(subcategoria => {
              console.log({"idCategoriaValueChangesSubcategoria":subcategoria});
              if (this.isBackspaceSubCategoria) {
                this.isBackspaceSubCategoria = false; // Resetear la variable
                return this.subCategoryList.slice();
              }
              return this._filterSubCategory(subcategoria);
            })
          );
        });
      }
    });
  }

  onKeyDown(event: KeyboardEvent, autocomplete: keyof PublicidadComponent) {
    console.log('InOnKeyDown');

    if (event.key === 'Backspace') {
      console.log('key Backspace pressed');
      const input = event.target as HTMLInputElement;
      // Marcamos que se presionó Backspace
      if (input.value && input.value.length === 1) {
        // Establecer la bandera de estado de la variable correcta a true
        (this[autocomplete] as boolean) = true;
      }
      (this[autocomplete] as boolean) = true;

    } else {
      (this[autocomplete] as boolean) = false;
    }
  }

  createForm() {
    this.form = this._fb.group({
      id: [null],
      titulo: [null, Validators.required],
      subtitulo: [null],
      info: [null],
      imagen: [null],
      link: [null],
      contacto: [null],
      idcategoria: [null],
      idsubcategoria: [null],
      idppublicidad: [null, [Validators.required, CustonValidator.isAutocomplete('Precio de Publicidad')]],
      estatus: [false]
    });
  }

  updateConditionalValidators() {
    if (this.dataTypePublicity === 'Clasificado') {
      this.form.get('idcategoria')?.setValidators([Validators.required, CustonValidator.isAutocomplete('Categoria')]);
      this.form.get('idsubcategoria')?.setValidators([Validators.required,  CustonValidator.isAutocomplete('Subcategoria')]);
    } else {
      this.form.get('idcategoria')?.clearValidators();
      this.form.get('idsubcategoria')?.clearValidators();
    }
    this.form.get('idcategoria')?.updateValueAndValidity();
    this.form.get('idsubcategoria')?.updateValueAndValidity();
  }

  loadDropdownData() {
    this._categoriasService.list().subscribe((res) => {
      this.categoryList = res.data;
      if (this.edit && this.data?.idsubcategoria?.idcategoria) {
        const categoryAux = this.categoryList.find(cat => cat.id === this.data?.idsubcategoria?.idcategoria);
        this.setCategoria(categoryAux!);
      }
      this.filteredCategory$ = this.form.get('idcategoria')!.valueChanges
      .pipe(
        startWith(''),
        map(value => (typeof value === 'string' ? value : value?.caption)),
        map(category => {
          console.log({"loadDropDownData category":category});
              if (this.isBackspaceCategoria) {
                this.isBackspaceCategoria = false; // Resetear la variable
                this.form.get('idsubcategoria')?.setValue(null);
                return this.categoryList.slice();
              }
              return this._filterCategory(category);
          // (category ? this._filterCategory(category) : this.categoryList.slice())
        }),);
    });
    this._publicidadPrecioService.listFormatted().subscribe((res) => {
      this.priceList = res.data;
      this.filteredPrice$ = this.form.get('idppublicidad')!.valueChanges.pipe(startWith(''), map(value => (typeof value === 'string' ? value : value?.caption ?? '')), map(pp => (pp ? this._filterPrice(pp) : this.priceList.slice())),);
    });
  }

  setValuesForm(data: Publicidad) {
    this.form.get('id')!.setValue(data.id);
    this.form.get('titulo')!.setValue(data.titulo);
    this.form.get('subtitulo')!.setValue(data.subtitulo);
    this.form.get('info')!.setValue(data.info);
    this.form.get('imagen')!.setValue(data.imagen);
    this.form.get('link')!.setValue(data.link);
    this.form.get('contacto')!.setValue(data.contacto);
    this.form.get('idsubcategoria')!.setValue(data.idsubcategoria);
    this.form.get('idppublicidad')!.setValue(data.idppublicidad);
    this.form.get('estatus')!.setValue(data.estatus);
    this.selectedPrice = data.idppublicidad;
    this.loadImages();
  }

  setCategoria(categoria: Categoria) {
    this.form.get('idcategoria')!.setValue(categoria);
  }


  displayFnCategory(type : Categoria): string {
    console.log('displayfnPadre return ', type && type.categoria ? type.categoria : '');
    return type && type.categoria ? type.categoria : '';
  }

  private _filterCategory(filtroType : string): Categoria[]{
    if (!filtroType || filtroType.length === 0) {
      return this.categoryList.slice();
    }
    console.log('filterCategoria:', filtroType);
    const filterValue = filtroType.toLowerCase();
    return this.categoryList.filter(option => option.categoria.toLowerCase().includes(filterValue));
  }


  displayFnSubCategory(type : Subcategoria): string {
    console.log('displayfnPadre return ', type && type.subcategoria ? type.subcategoria : '');
    return type && type.subcategoria ? type.subcategoria : '';
  }

  private _filterSubCategory(filtroType : string): Subcategoria[]{
    console.log('filterSubCategoria:', filtroType);
    const filterValue = filtroType.toLowerCase();
    return this.subCategoryList.filter(option => option.subcategoria.toLowerCase().includes(filterValue));
  }

  displayFnPrice(type : PublicidadPrecioFormateado): string {
    console.log('displayfnPadre return ', type && type.descripcion ? type.descripcion : '');
    return type && type.descripcion ? type.descripcion : '';
  }

  private _filterPrice(filtroType : string): PublicidadPrecioFormateado[]{
    console.log('filterPrice:', filtroType);
    const filterValue = filtroType.toLowerCase();
    return this.priceList.filter(option => option.descripcion.toLowerCase().includes(filterValue));
  }

  async onFileSelected(event: Event): Promise<void> {
    const target = event.target as HTMLInputElement;
    const files = Array.from(target.files ?? []) as File[];
    this.invalidFiles = [];
    const errorMessages: string[] = [];

    if (!this.selectedPrice) {
      this.openSnackBar([`Debe seleccionar un precio de publicidad.`], 'snack-bar-error');
      this.selectedFiles = [];
      target.value = '';
      return;
    }

    const allowedExts = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'mp4', 'mov', 'avi', 'wmv'];
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml', 'video/mp4', 'video/quicktime', 'video/x-msvideo', 'video/x-ms-wmv'];

    const getExt = (name: string): string => {
      const idx = name.lastIndexOf('.');
      return idx < 0 ? '' : name.slice(idx + 1).toLowerCase();
    };

    for (const file of files) {
      const ext = getExt(file.name);
      if (!allowedExts.includes(ext) || !allowedMimes.includes(file.type)) {
        errorMessages.push(`Formato de archivo no válido: <strong>${file.name}</strong> (permite: jpg, jpeg, png, gif, webp, svg, mp4, mov, avi, wmv)`);
      }
    }
    if (errorMessages.length > 0) {
      this.selectedFiles = [];
      this.previews = [];
      target.value = '';
      this.openSnackBar(errorMessages, 'snack-bar-error');
      return;
    }

    // maxfiles validation
    if (files.length > this.selectedPrice.maxfiles) {
      errorMessages.push(`No puede seleccionar más de ${this.selectedPrice.maxfiles} archivos.`);
      this.selectedFiles = [];
      this.openSnackBar(errorMessages, 'snack-bar-error');
      target.value = '';
      return;
    }

    // maxweightmb validation
    const totalSize = files.reduce((acc, file) => acc + file.size, 0);
    const maxSizeInBytes = this.selectedPrice.maxweightmb * 1024 * 1024;
    if (totalSize > maxSizeInBytes) {
      errorMessages.push(`El tamaño total de los archivos no puede exceder los ${this.selectedPrice.maxweightmb} MB.`);
    }

    const validFiles: File[] = [];

    for (const file of files) {
      let isValid = true;
      let fileError = '';
      if (file.type.startsWith('image/')) {
        const img = new Image();
        const imagePromise = new Promise<void>((resolve) => {
          img.onload = () => {
            if (img.width > this.selectedPrice.maxwidth || img.height > this.selectedPrice.maxheight) {
              fileError = `Las dimensiones de la imagen <strong>${file.name}</strong> no pueden exceder ${this.selectedPrice.maxwidth}x${this.selectedPrice.maxheight}px.`;
              isValid = false;
            }
            resolve();
          };
          img.src = URL.createObjectURL(file);
        });
        await imagePromise;
      } else if (file.type.startsWith('video/')) {
        if (!isBrowser()) { continue; }
        const video = document.createElement('video');
        const videoPromise = new Promise<void>((resolve) => {
          video.onloadedmetadata = () => {
            if (video.videoWidth > this.selectedPrice.maxwidth || video.videoHeight > this.selectedPrice.maxheight) {
              fileError = `Las dimensiones del video <strong>${file.name}</strong> no pueden exceder ${this.selectedPrice.maxwidth}x${this.selectedPrice.maxheight}px.`;
              isValid = false;
            }
            resolve();
          };
          video.src = URL.createObjectURL(file);
        });
        await videoPromise;
      }
      if (isValid) {
        validFiles.push(file);
      }
      else {
        this.invalidFiles.push({ file: file, error: fileError });
        errorMessages.push(fileError);
      }
    }

    if (errorMessages.length > 0) {
      this.selectedFiles = [];
      this.previews = [];
      target.value = '';
      this.openSnackBar(errorMessages, 'snack-bar-error');
      return;
    }

    this.selectedFiles = validFiles;

    if (this.selectedFiles.length === 0) {
      return;
    }

    for (const file of this.selectedFiles) {
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        this.previews.push(e.target?.result as string);
        console.log({preview: this.previews});
      };
      reader.readAsDataURL(file);
    }

    setTimeout(() => {
      this.previewContainer.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  loadImages() {
    if (this.data?.imagen && this.data.imagen.length > 0) {
      this.previews = this.data.imagen
        .split(',')
        .map(url => environment.backendApiUrl + url.trim())
        .filter(url => url.length > 0);
    }
  }

  removeFile(index: number, preview: string): void {
    if (this.edit) {
      const image = this.form.get('imagen')!.value;
      const newImage = image.replace(preview.replace(environment.backendApiUrl, ''), '').replace(/(^,)|(,$)/g, '');
      this.form.get('imagen')!.setValue(newImage);
    }
    this.selectedFiles.splice(index, 1);
    this.previews.splice(index, 1);
    if (this.selectedFiles.length === 0) {
      this.fileInput.nativeElement.value = '';
    }

  }

  save() {
    if (this.form.invalid) {
      const errors = calculateErrors(this.form, this.fields);
      this.openSnackBar(errors.map(e => e.message), 'snack-bar-error');
      return;
    }

    this._publicidadService.save(this.form.value, this.edit).subscribe(
      (res) => {
        if (res.success) {
          this.isSaved = true;
          const publicidadId = res.data.id;
          const msgs: string[] = [];
          if (typeof res.message === 'string') {
            msgs.push(res.message);
          }
          if (this.selectedFiles.length > 0) {
            this._publicidadService.uploadFiles(publicidadId, this.selectedFiles).subscribe(
              (uploadRes) => {
                if (typeof uploadRes.message === 'string') {
                  msgs.push(uploadRes.message);
                }
                this.openSnackBar(msgs, 'snack-bar-done');
                res.data.imagen = uploadRes.data.imagen;
              }
            );
          } else {
            this.openSnackBar(msgs, 'snack-bar-done');
            console.log({uploadRetorno: { ...res }});
          }

          this.itemPublicidadAdds.push(res.data);
          if (this.isSaved && this.dialogRef) {
            this.onNoClick();
          }
          this.clearForm();
        } else {
          this.openSnackBar(res.message, 'snack-bar-error');
        }
      }
    );
  }

  onNoClick(): void {
    this.dialogRef?.close(this.itemPublicidadAdds);
  }

  /**
   * @param message array con los mensajes que se quieren mostrar
   * @param classcss info|error
   */
  openSnackBar(message : string[] | undefined, classcss : string) {
    console.log({openSnackBar: message});

      this._snackBar.openFromComponent(SnackBarComponent, {
          duration: 5000,
          data: message,
          panelClass: [classcss]
      });
  }

  clearForm() {
    this.form.reset();
    this.selectedFiles = [];
    this.previews = [];
    this.invalidFiles = [];
    this.fileInput.nativeElement.value = '';
    this.isSaved = false;
  }
}
