import { Injectable } from '@angular/core';
import { Observable, Subscription, interval, map, shareReplay } from 'rxjs';

export interface Cronometro {
  iniciado: boolean;
  tiempoRecorrido: number;
  horas: number;
  minutos: number;
  segundos: number;
}

@Injectable({
  providedIn: 'root',
})
export class CronometroService {
  private Csubscription: Subscription | null = null;

  private tiempoRecorrrido = 0;
  private inciado = false;

  // private cronometro$: Observable<Cronometro>
  // constructor(){
  //   this.cronometro$ = interval(1000).pipe(
  //     map(()=>{
  //       if(this.inciado){
  //         this.tiempoRecorrrido += 1000;
  //       }
  //       return this.calcularCronometro();
  //     }),
  //     shareReplay(1)
  //   );
  // }

  // getCronometro(): Observable<Cronometro>{
  //   return this.cronometro$;
  // }

  constructor() {}

  crearObservable(): Observable<Cronometro> {
    return new Observable<Cronometro>((subscriber) => {
      subscriber.next(this.calcularCronometro());

      this.Csubscription = interval(1000).subscribe(() => {
        if (this.inciado) {
          this.tiempoRecorrrido += 1000;
          subscriber.next(this.calcularCronometro());
        }
      });

      return () => {
        if (this.Csubscription) {
          this.Csubscription.unsubscribe();
        }
      };
    });
  }
  obtenrTiempoObservable(): Observable<Cronometro> {
    return interval(1000).pipe(
      map(() => {
        if (this.inciado) {
          this.tiempoRecorrrido += 1000;
        }
        return this.calcularCronometro();
      })
    );
  }

  iniciar(): void {
    
    this.inciado = true;
  }

  detener(): void {
    this.inciado = false;
  }

  reiniciar(): void {
    this.detener();
    this.tiempoRecorrrido = 0;
  }

  private calcularCronometro(): Cronometro {
    const totalSegundos = Math.floor(this.tiempoRecorrrido / 1000);
    const horas = Math.floor(totalSegundos / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    return {
      iniciado: this.inciado,
      tiempoRecorrido: this.tiempoRecorrrido,
      horas,
      minutos,
      segundos,
    };
  }

  obtenerEstado(): Cronometro {
    return this.calcularCronometro();
  }

  limpiar(): void {
    this.detener();
    if (this.Csubscription) {
      this.Csubscription.unsubscribe();
    }
  }
}
