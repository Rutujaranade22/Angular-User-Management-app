import { bootstrapApplication } from '@angular/platform-browser';
  import { FormsModule } from '@angular/forms';
import { AppComponent } from './app/app';
import { provideHttpClient } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { appConfig } from './app/app.config';
bootstrapApplication(AppComponent, {
  providers: [provideHttpClient(), importProvidersFrom(FormsModule)]
});