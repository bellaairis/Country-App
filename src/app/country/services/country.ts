import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountryResponse } from '../interface/rest-countries.interfaces';
import { catchError, delay, map, Observable, of, pipe, tap, throwError } from 'rxjs';
import { country } from '../interface/country.interfaces';
import { CountryMapper } from '../mappers/country.mapper';
import { Region } from '../interface/region.type';


const API_URL='https://restcountries.com/v3.1'

@Injectable({
  providedIn: 'root'
})
export class Country {

  //pedicion http, para la informacion: inyectamos el servicio
  private http= inject(HttpClient);

// Creamos un observable que llame la interface, usamos map
  private queryCacheCapital=new  Map <string, country[]>()
  private queryCacheCountry=new  Map <string, country[]>()
  private queryCacheRegion=new  Map <Region, country[]>()

  
  searchByCaptital(query:string):Observable<country[]>{
    query=query.toLowerCase();

    if(this.queryCacheCountry.has(query)){
      return of(this.queryCacheCountry.get(query) ?? [])
    }

    // Aca se crea el condicional para obtener el historial del query, es decir, la ultima busqueda
    if(this.queryCacheCapital.has(query)){
        return of(this.queryCacheCapital.get(query) ?? [])
    }
    
    return this.http.get <RESTCountryResponse[]>(`${API_URL}/capital/${query}`)
  //Aca mapeamos la respuesta del API a la interfaz country que necesitamos, para poder usarla en todas las paginas
    .pipe(
      map(CountryMapper.mapRestCountryResponseToCountry),
      tap((countries)=> this.queryCacheCapital.set(query, countries)),
      delay (2000),
       
      catchError((error)=>{
       console.log('error en la busqueda');

       return throwError(()=> new Error(`No se encontraron paises con la capital: ${query}`));

      })    
    )
    
  }


  searchByCountry(query:string): Observable<country[]>{
    query=query.toLowerCase(); 
   
    return this.http.get<RESTCountryResponse[]>(`${API_URL}/name/${query}`).pipe(
      map(CountryMapper.mapRestCountryResponseToCountry),
      delay(700), //Simular tiempo de carga
       
      catchError((error)=>{
        console.log('error en la busqueda', error);

       return throwError(()=> new Error(`No se encontraron paises con: ${query}`));

      })
    
    ); 
  }

   searchByRegion(region:Region): Observable<country[]>{
      
    return this.http.get<RESTCountryResponse[]>(`${API_URL}/region/${region}`).pipe(
      map(CountryMapper.mapRestCountryResponseToCountry),
      tap((countries)=> this.queryCacheRegion.set(region,countries)),
      catchError((error)=>{
        console.log('error en la busqueda', error);

       return throwError(()=> new Error(`No se encontraron paises con: ${region}`));

      })
    
    ); 
  }

   searchCountryByAlphaCode(code:string){
   
    return this.http.get<RESTCountryResponse[]>(`${API_URL}/alpha/${code}`).pipe(
      map(CountryMapper.mapRestCountryResponseToCountry),
      map(countries=>countries.at(0)),
       
      catchError((error)=>{
        console.log('error en la busqueda', error);

       return throwError(()=> new Error(`No se encontraron paises con: ${code}`));

      })
    
    ); 
  }



}
