import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { InvoiceService, Invoice, InvoiceItem } from '../../services/invoice.service';

@Component({
  selector: 'app-invoice-detail',
  standalone: true,
  templateUrl: './invoice-detail.component.html',
  styleUrls: ['./invoice-detail.component.css'],
  imports: [CommonModule]  // <-- required for number/date pipes and ngFor/ngIf
})
export class InvoiceDetailComponent implements OnInit {
  invoice: Invoice | null = null;
  loading = true;
  errorMessage = '';

  constructor(private route: ActivatedRoute, private invoiceService: InvoiceService) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.loadInvoice(+id);
    else { this.errorMessage = 'Invalid Invoice ID'; this.loading = false; }
  }

  loadInvoice(id: number): void {
    this.loading = true;
    this.invoiceService.getInvoiceById(id).subscribe({
      next: (res: Invoice) => {
        this.invoice = res;
        // Optional: ensure date is a Date object for the date pipe
        if (this.invoice?.date) this.invoice.date = new Date(this.invoice.date).toISOString();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load invoice';
        this.loading = false;
      }
    });
  }

  getLineTotal(item: InvoiceItem): number {
    return item.unit_price * item.quantity;
  }
}
