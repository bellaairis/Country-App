import { Component, input } from '@angular/core';
import { country } from '../../interface/country.interfaces';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'country-list',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './country-list.html',
})
export  class CountryList { 

countries= input.required<country[]>();

errorMessage= input <string | unknown>();
isLoading= input <Boolean>(false);
isEmpty= input <Boolean>(false);

}
