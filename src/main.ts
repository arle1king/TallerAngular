import { platformBrowser } from '@angular/platform-browser';
import { AppModule } from './app/app-module';

// Bootstrap Angular application. Legacy DOM-manipulation UI removed —
// the app now renders from <app-root> in src/index.html and uses Angular components.
platformBrowser()
  .bootstrapModule(AppModule, {
    ngZoneEventCoalescing: true,
  })
  .catch(err => console.error(err));
