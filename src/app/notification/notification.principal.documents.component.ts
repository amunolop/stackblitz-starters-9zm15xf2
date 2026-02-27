import { Component } from '@angular/core';

import type { SearchCriteria } from './search/notificacion.search.document.component';
import type { ScorePayload } from './score/notification.score.document.component';
import type { NotificationResultRow } from './results/notification.results.document.component';

@Component({
  selector: 'hfraud-notification-principal-documents',
  templateUrl: './notification.principal.documents.component.html',
  styleUrls: ['./notification.principal.documents.component.scss'],
})
export class NotificationPrincipalDocumentsComponent {
  results: NotificationResultRow[] = [];

  search(criteria: SearchCriteria): void {
    // TODO: sustituir por llamada real a servicio/API
    console.log('searchCriteria:', criteria);

    this.results = [
      {
        fAlta: '1',
        fCoincide: '2,3,4',
        fechaMatch: '1/1/25',
        grupoAlerta: '1',
        sensibilidadAlertado: '0,5',
        gestionado: 'Si',
      },
      {
        fAlta: '76',
        fCoincide: '5,6,7',
        fechaMatch: '1/3/25',
        grupoAlerta: '3',
        sensibilidadAlertado: '0,7',
        gestionado: 'No',
      },
    ];
  }

  score(payload: ScorePayload): void {
    // TODO: sustituir por guardado real a servicio/API
    console.log('scorePayload:', payload);
  }
}