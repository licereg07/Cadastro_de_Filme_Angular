import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Serie } from '../serie';

@Component({
  selector: 'app-serie-component',
  standalone: false,
  templateUrl: './serie-component.html',
  styleUrl: './serie-component.css',
})
export class SerieComponent {
   series: Serie[] = [];
   formGroupSerie: FormGroup;

    constructor(private formBuilder: FormBuilder) {

   this.formGroupSerie = this.formBuilder.group({
     id: [''],
     name: [''],
     genero: [''],
     nota: ['']
   });

 }
  save() {
    this.series.push(this.formGroupSerie.value);
    this.formGroupSerie.reset();
 }
}

