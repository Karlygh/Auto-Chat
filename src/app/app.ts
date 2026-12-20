import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LandingComponent } from '@features/landing/landing.component';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LandingComponent],
  template: '<app-landing />',
})
export class App {}
