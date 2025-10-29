import { Component, inject, resource } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Country } from '../../services/country';
import { NotFound } from '../../components/not-found/not-found';
import { CountryInformation } from './country-information/country-information';

@Component({
  selector: 'app-country-page',
  imports: [NotFound, CountryInformation],
  templateUrl: './country-page.html',
})
export class CountryPage { 

countryCode=inject(ActivatedRoute).snapshot.params['code'];
countrieService=inject(Country);

countryResource = rxResource({
  params:()=> ({code: this.countryCode}),
  stream: ({params})=>{
    return this.countrieService.searchCountryByAlphaCode(params.code)
  }
})


}
