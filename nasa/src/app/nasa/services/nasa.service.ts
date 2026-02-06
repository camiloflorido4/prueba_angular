import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Neo } from '../interfaces/nasa.interfaces';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NasaService {

  private _dates: any[] = [];
  private _apodObj: any;
  private apiKey = 'rx2wSxJUz3wnGcFgrV8FDQu4FbAxhlSji7SaMgM3';
  private _cmeEvents: any[] = [];


  constructor(private http: HttpClient) { }

  get dates() {
    return [...this._dates];
  }

  get apod() {
    return this._apodObj;
  }
  get cmeEvents(): any[] {
    return this._cmeEvents;
  }

  getApod() {
    /**
     * Paso 1
     * Almacene en una variable un número aleatorio entre 1 y 7
     */
    const randomDays = Math.floor(Math.random() * 7) + 1;

    /**
     * Paso 2
     * Fecha aleatoria entre últimos 7 días
     * Obtenga y almacene en una variable la fecha actual
     * A los días de la fecha actual le debe restar el número obtenido en el Paso 1 para obtener una fecha aleatoria de los últimos 7 días
     */
    const today = new Date();

    today.setDate(today.getDate() - randomDays);

    const randomDate = today.toISOString().split('T')[0];

    /**
     * Paso 3
     * petición APOD endpoint
     * consulte el endpoint https://api.nasa.gov/planetary/apod enviando los parámetros:
     * date = fecha obtenida en el Paso 2 en formato YYYY-MM-DD
     * api_key = su API KEY generado en el sitio web https://api.nasa.gov/
     * Debe asignar el valor de la respuesta del endpoint a la variable global _apod que ya se encuentra declarada, ejemplo: this._apodObj = respuesta;
     */

    const url = `https://api.nasa.gov/planetary/apod?api_key=${this.apiKey}&date=${randomDate}`;

    /* console.log('esta es la url', url); */

    this.http.get(url).subscribe({
      next: (response: any) => {
        this._apodObj = response;
        console.log('Correcto;', response);
      },
      error: (err) => console.error(err)
    });

  }

  /**
   * 
   * @param date Fecha seleccionada en el input date
   */
  buscarNeo(date: string) {
    /**
     * Paso 1
     * petición NEOWS endpoint
     * consulte el endpoint https://api.nasa.gov/neo/rest/v1/feed enviando los parámetros:
     * api_key = su API KEY generado en el sitio web https://api.nasa.gov/
     * start_date = parámetro date recibido en la función en formato YYYY-MM-DD.
     * end_date = parámetro date recibido en la función en formato YYYY-MM-DD.
     * Nota: para start_date y end_date se utiliza el mismo valor el cual llega como parámetro de la función.
     * Debe asignar el valor de la respuesta del endpoint a la variable global _dates, ejemplo: this._dates = respuesta.near_earth_objects[date], siendo [date] el parámetro que recibe la función;
     */

    const url = `https://api.nasa.gov/neo/rest/v1/feed?` + `start_date=${date}&end_date=${date}&api_key=${this.apiKey}`;
    console.log('url de buscarneo', url);

    this.http.get<any>(url).subscribe({
      next: (response) => {
        this._dates = response.near_earth_objects[date];
        console.log('NEOS:', this, this._dates);
      },
      error: (err) => console.error(err)
    })

  }

  /**
   * EndPoint de Donki
   * Herramienta integral para metereólogos, cientificos y comunidad cientifica.
   * Este EndPont se encarga de obtener eventos de clima espacial (CME)
   * Se configuro 20 eventos.

  **/

  fetchCME(limit: number = 20): void {
  const url = `https://api.nasa.gov/DONKI/CME?api_key=${this.apiKey}`;
  console.log('CME URL:', url);

  this.http.get<any[]>(url).subscribe({
    next: (response) => {
      this._cmeEvents = response.slice(0, limit);
      console.log(`Mostrando ${this._cmeEvents.length} eventos CME`, this._cmeEvents);
    },
    error: (err) => console.error('Error fetching CME:', err)
  });
}


}
