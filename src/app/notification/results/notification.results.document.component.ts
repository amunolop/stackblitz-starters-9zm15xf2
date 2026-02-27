import { Component, Input } from '@angular/core';

export type NotificationResultRow = {
  fAlta: string;
  fCoincide: string;
  fechaMatch: string;
  grupoAlerta: string;
  sensibilidadAlertado: string;
  gestionado: 'Si' | 'No';
};

@Component({
  selector: 'hfraud-notification-results-document',
  templateUrl: './notification.results.document.component.html',
  styleUrls: ['./notification.results.document.component.scss'],
})
export class NotificationResultsDocumentComponent {
  @Input() results: NotificationResultRow[] = [];
}