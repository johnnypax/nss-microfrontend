import { Component, signal, effect } from '@angular/core';

@Component({
  selector: 'app-kpi-widget',
  standalone: true,
  template: `
    <div style="padding:12px">
      <h2>KPI (Angular)</h2>
      <p>Utenti attivi: {{ active() }}</p>
      <button (click)="inc()">+1</button>
    </div>
  `
})
export class KpiWidgetComponent {
  active = signal(42);
  constructor() { effect(() => console.log('KPI active =', this.active())); }
  inc() { this.active.update(v => v + 1); }
}
