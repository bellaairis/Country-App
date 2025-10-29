import { Component, inject, REQUEST, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { CountryList } from "../../components/country-list/country-list";
import { Country } from '../../services/country';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage { 

  countryService= inject(Country);
  activatedRoute=inject(ActivatedRoute);
  router=inject(Router);
  queryParam= this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';
  query = signal (this.queryParam);
  
  countryResource = rxResource ({

    params:() => ({ query: this.query() }),
    stream: ({params}) =>{

      if(!params.query) return of ([]);

      this.router.navigate(['/country/by-country'], {
        queryParams:{
          query: params.query
        }
      })
        return this.countryService.searchByCaptital(params.query)
      }
  })  
}

// ¿Qué hace este componente?

// En resumen:

// Lee un parámetro de la URL (?query=algo)

// Guarda ese valor en un signal para reaccionar a cambios

// Usa rxResource() para crear un flujo (stream) de datos que:

// Observa el valor de búsqueda (query)

// Llama a un servicio que busca países

// Devuelve los resultados automáticamente cuando cambia la búsqueda
