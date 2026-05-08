import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';

import { BotoncambianteComponent } from './botones/botoncambiante/botoncambiante.component';
import { CajacambianteComponent } from './caja/cajacambiante/cajacambiante.component';

@NgModule({
  declarations: [
    AppComponent,
    BotoncambianteComponent,
    CajacambianteComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }