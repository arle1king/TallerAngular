import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { Serie } from './Serie';
import { series as seriesData } from './data';

@Injectable({ providedIn: 'root' })
export class SeriesService {

  getAll(): Observable<Serie[]> {
    return of(seriesData);
  }

  getById(id: number): Observable<Serie | undefined> {
    return of(seriesData).pipe(
      map(list => list.find(s => s.id === id))
    );
  }
}
