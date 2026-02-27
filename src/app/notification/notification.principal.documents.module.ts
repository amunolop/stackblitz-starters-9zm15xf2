import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NotificationPrincipalDocumentsComponent } from './notification.principal.documents.component';
import { NotificationSearchDocumentComponent } from './search/notificacion.search.document.component';
import { NotificationScoreDocumentComponent } from './score/notification.score.document.component';
import { NotificationResultsDocumentComponent } from './results/notification.results.document.component';

@NgModule({
  declarations: [
    NotificationPrincipalDocumentsComponent,
    NotificationSearchDocumentComponent,
    NotificationScoreDocumentComponent,
    NotificationResultsDocumentComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
  ],
  exports: [
    NotificationPrincipalDocumentsComponent,
  ],
})
export class NotificationPrincipalDocumentsModule {}