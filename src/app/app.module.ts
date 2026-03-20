import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { InterpolationComponent } from './modules/interpolation/interpolation/interpolation.component';
import { CustomComponent } from './modules/customComponent/customer.component';
import { FunctionComponent } from './modules/function/function/function.component';

@NgModule({
  declarations: [
    AppComponent,
    InterpolationComponent,
    CustomComponent,
    FunctionComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
