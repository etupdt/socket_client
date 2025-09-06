import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Cube } from '../interfaces/cube.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cubes {
  
  constructor(
    private http: HttpClient
  ) { }

  cubes: Cube[] = []

  getCubes(batiment: string): Observable<any> {

    return this.http.get(
      environment.backendNode + `/cubes/${batiment}`
    )


  }

  postCubes(batiment: string): void {

    this.http.post(
      environment.backendNode + `/cubes/all`,
      {
        'cubes': this.cubes,
        'fileName': batiment
      }
    ).subscribe({
      next: (res) => {
        this.cubes = res as Cube[]
      },
      error: (error: { error: { message: any; }; }) => {
        console.log('erreur : ', error.error.message)
      }

    })


  }

}
