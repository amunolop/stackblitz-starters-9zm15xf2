import { Component, EventEmitter, Output } from '@angular/core';

export type SearchCriteria = {
  fechaDesde: string;
  fechaHasta: string;
  grupo: '1' | '2' | '3' | 'TODOS';
  gestionado: 'SI' | 'NO' | 'TODOS';
};

@Component({
  selector: 'hfraud-notificacion-search-document',
  templateUrl: './notificacion.search.document.component.html',
  styleUrls: ['./notificacion.search.document.component.scss'],
})
export class NotificationSearchDocumentComponent {
  @Output() searchRequested = new EventEmitter<SearchCriteria>();

  model: SearchCriteria = {
    fechaDesde: '01/10/2025',
    fechaHasta: '27/10/2025',
    grupo: 'TODOS',
    gestionado: 'TODOS',
  };

  requestSearch(): void {
    this.searchRequested.emit({ ...this.model });
  }
}