import { Component, OnInit } from '@angular/core';
import { InvoiceService, Invoice } from '../../services/invoice.service';
import { Router } from '@angular/router';
import { DatePipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-invoice-list',
  templateUrl: './invoice-list.component.html',
  styleUrls: ['./invoice-list.component.css'],
  imports: [DecimalPipe, DatePipe]
  })
  

export class InvoiceListComponent implements OnInit {
invoice: any;
errorMessage: any;
goBack() {
throw new Error('Method not implemented.');
}
  invoices: Invoice[] = [];

  constructor(private invoiceService: InvoiceService, private router: Router) {}

  ngOnInit(): void { this.loadInvoices(); }

  loadInvoices(): void {
    this.invoiceService.getInvoices().subscribe({
      next: (res) => this.invoices = res,
      error: (err) => console.error(err)
    });
  }

  viewInvoice(id: number) { this.router.navigate(['/invoice', id]); }
  editInvoice(id: number) { this.router.navigate(['/invoice-create'], { queryParams: { id } }); }
  deleteInvoice(id: number) {
    if (confirm('Are you sure?')) this.invoiceService.deleteInvoice(id).subscribe(()=>this.loadInvoices());
  }
}
