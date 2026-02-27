import { Component, EventEmitter, Output } from '@angular/core';

export type ScorePayload = {
  scoreRange: string;
  grupo: '1' | '2' | '3';
};

@Component({
  selector: 'hfraud-notification-score-document',
  templateUrl: './notification.score.document.component.html',
  styleUrls: ['./notification.score.document.component.scss'],
})
export class NotificationScoreDocumentComponent {
  @Output() scoreRequested = new EventEmitter<ScorePayload>();

  scoreRange = '[0,1]';
  grupo: ScorePayload['grupo'] = '1';

  requestSave(): void {
    this.scoreRequested.emit({ scoreRange: this.scoreRange, grupo: this.grupo });
  }
}