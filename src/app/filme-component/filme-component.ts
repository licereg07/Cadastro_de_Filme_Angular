import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import {Filme} from '../filme';


@Component({
  selector: 'app-filme-component',
  standalone: false,
  templateUrl: './filme-component.html',
  styleUrl: './filme-component.css',
})
export class FilmeComponent {
   filmes: Filme[] = [];
   formGroupFilme: FormGroup;

    constructor(private formBuilder: FormBuilder) {

   this.formGroupFilme = this.formBuilder.group({
     id: [''],
     name: [''],
     genero: [''],
     nota: ['']
   });

 }
 save() {
    this.filmes.push(this.formGroupFilme.value);
    this.formGroupFilme.reset();
 }
}



