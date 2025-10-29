import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Subscription } from 'rxjs';
import { CronometroService, Cronometro } from './services/cronometro';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  cronometro: Cronometro = {
    iniciado: false,
    tiempoRecorrido: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
  };

  private CSubscription: Subscription = new Subscription();

  constructor(private cronometroService: CronometroService) {}

  ngOnInit(): void {
    this.CSubscription = this.cronometroService
      .obtenrTiempoObservable()
      .subscribe(
        (state: Cronometro) => {
          this.cronometro = state;
          console.log('Tiempo Actualizado', state);
        },
        (error) => {
          console.error('Error en el tiempo: ', error);
        }
      );

    this.cronometro = this.cronometroService.obtenerEstado();
  }
  iniciarTiempo(): void {
    this.cronometroService.iniciar();
  }

  detenerTiempo(): void {
    this.cronometroService.detener();
  }

  reiniciarTiempo(): void {
    this.cronometroService.reiniciar();
  }

  formatearTiempo(): string {
    const { horas, minutos, segundos } = this.cronometro;
    return `${this.padZero(horas)}:${this.padZero(minutos)}:${this.padZero(
      segundos
    )}`;
  }
  private padZero(value: number): string {
    return value.toString().padStart(2, '0');
  }
  ngOnDestroy(): void {
    if (this.CSubscription) {
      this.CSubscription.unsubscribe();
    }
    this.cronometroService.detener();
  }
}
