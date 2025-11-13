import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KpiWidgetComponent } from './kpi-widget/kpi-widget';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, KpiWidgetComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('widget-kpi-angular');
}
