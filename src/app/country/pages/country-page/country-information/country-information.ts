import { Component, input } from '@angular/core';
import { country } from '../../../interface/country.interfaces';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'country-information',
  imports: [DecimalPipe],
  templateUrl: './country-information.html',
})
export class CountryInformation {
// Aca se recibe la informacion del pais desde el country-page.ts, de los paises buscadoos


country=input.required<country>()


 }
