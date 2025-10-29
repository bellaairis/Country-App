import { Route } from "@angular/router";
import { ByCapitalPage } from "./pages/by-capital-pag/by-capital-page";
import { CountryLayout } from "./layouts/countryLayout/countryLayout";
import { ByCountryPage } from "./pages/by-country-pag/by-country-page";
import { ByRegionPage } from "./pages/by-region-pag/by-region-page";
import { CountryPage } from "./pages/country-page/country-page";

export const countryRoutes: Route[] = [

    {
        path: '',
        component: CountryLayout,
        children: [
            {
                path: 'by-capital',
                component: ByCapitalPage,
            },          
            {
                path: 'by-country',
                component: ByCountryPage,
            },
            {
                path: 'by/:code',
                component: CountryPage,
            }, 
            {
                path: 'by-region',
                component:ByRegionPage,
            },
            // {
            //     path: '**',
            //     redirectTo: 'by-capital',
            // },
        ]
    },



];


export default countryRoutes;