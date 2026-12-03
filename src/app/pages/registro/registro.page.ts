import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: false,
})
export class RegistroPage {

  estudiante = {
    nombre: '',
    correo: '',
    carrera: '',
    semestre: ''
  };

  onSubmit(formulario: NgForm) {
    if (formulario.invalid) {
      return;
    }
    console.log('Estudiante registrado:', this.estudiante);
  }
}