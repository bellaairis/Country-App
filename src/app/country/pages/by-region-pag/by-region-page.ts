import { Component, inject, linkedSignal, signal } from '@angular/core';
import { CountryList } from "../../components/country-list/country-list";
import { Country } from '../../services/country';
import { Region } from '../../interface/region.type';
import { rxResource } from '@angular/core/rxjs-interop';
import { of, catchError, timer, switchMap } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';

function validateQueryParam(queryParam:string): Region{
  queryParam= queryParam.toLowerCase();

  const validateRegions: Record <string, Region>={
      'Africa':'Africa',
    'Americas': 'Americas',
    'Asia': 'Asia',
    'Europe': 'Europe',
    'Oceania': 'Oceania',
    'Antarctic': 'Antarctic',
  };
  return validateRegions [queryParam] ?? 'Americas';
}

@Component({
  selector: 'app-by-region-page',
  imports: [CountryList],
  templateUrl: './by-region-page.html',
})
export class ByRegionPage {

countryService= inject(Country);
activatedRoute=inject(ActivatedRoute);
router=inject(Router);
queryParam= this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

  selectedRegion=linkedSignal<Region>(()=> validateQueryParam(this.queryParam));

  countryResource = rxResource ({    
    params:() => ({ region: this.selectedRegion() }),
    stream: ({params}) =>{ 
      if(!params.region) return of ([]);

      this.router.navigate(['/country/by-region'],{
        queryParams:{
          query:params.region
        }        
      })

     
        return  this.countryService.searchByRegion(params.region)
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
