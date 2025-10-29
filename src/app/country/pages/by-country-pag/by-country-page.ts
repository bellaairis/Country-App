import { Component, inject, resource, signal} from '@angular/core';
import { CountryList } from "../../components/country-list/country-list";
import { SearchInput } from "../../components/search-input/search-input";
import { Country } from '../../services/country';
import { catchError, delay, firstValueFrom, of, switchMap, timer } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-by-country-page',
  imports: [CountryList, SearchInput],
  templateUrl: './by-country-page.html',
})
export class ByCountryPage { 

countryService= inject(Country);
router=inject(Router);
activatedRoute=inject(ActivatedRoute);
 queryParam= this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';
query = signal (this.queryParam);
countryResource = rxResource ({    

    params:() => ({ query: this.query() }),
    stream: ({params}) =>{ 
      if(!params.query) return of ([]);
      
      this.router.navigate(['/country/by-country'],{
        queryParams:{
          query:params.query
        }
      })

        return  this.countryService.searchByCountry(params.query)
        .pipe(

        catchError((error) => {          
        console.error('Error en búsqueda:', error.message);
        // Devuelve arreglo vacío para que el isLoading no se quede en true, y pueda mostrar el error
        return timer(1500).pipe(switchMap(() => of([])));
      })
    );
  }
  })


 }
