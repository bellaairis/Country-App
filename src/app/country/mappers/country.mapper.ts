//Aca voy a transformar la respuesta del API a la interfaz que yo necesito en mi aplicacion, 
//esto para tener solo los datos que necesito en la interface country que ya cree

import { RESTCountryResponse } from "../interface/rest-countries.interfaces";
import { country } from "../interface/country.interfaces";  


export class CountryMapper {

    static mapperRESTCountryResponse(item:RESTCountryResponse):country{
        return{
            cca2: item.cca2,
            flag: item.flag,
            flagSvg: item.flags.svg,
            name: item.translations['spa'].common ?? item.name.common, //Nombres es español
            capital: Array.isArray(item.capital) && item.capital.length > 0 
      ? item.capital.join(', ') 
      : 'No capital', //Se aplica el join por si hay mas de un argumento en el array
            population: item.population,
            region: item.region,
            subregion: item.subregion,
            
            
        }
    }


    static mapRestCountryResponseToCountry (items:RESTCountryResponse[]): country[]{
         return items.map(CountryMapper.mapperRESTCountryResponse);
        }
    }