import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule, DecimalPipe } from '@angular/common'; // Required for number/date pipes
import { FormsModule } from '@angular/forms';               // Required for ngModel
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { InvoiceListComponent } from './components/invoice-list/invoice-list.component';
import { InvoiceDetailComponent } from './components/invoice-detail/invoice-detail.component';
import { InvoiceCreateComponent } from './components/invoice-create/invoice-create.component';
import { routes } from './app.routes';

@NgModule({
  declarations: [
    
  ],
  imports: [
    BrowserModule,
    CommonModule,             // fixes number/date pipe errors
    FormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes),
    AppComponent,               // import standalone component
    InvoiceCreateComponent,     // standalone component
    InvoiceListComponent,
    InvoiceDetailComponent,
    InvoiceCreateComponent
  ],
  providers: [DecimalPipe],
  
})
export class AppModule { }
