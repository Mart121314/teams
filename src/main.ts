import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { TeamPageComponent } from './app/app.component';

bootstrapApplication(TeamPageComponent, appConfig)
  .catch((err) => console.error(err));
