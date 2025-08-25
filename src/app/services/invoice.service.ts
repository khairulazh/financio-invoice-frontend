import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

// Interface for invoice line items
export interface InvoiceItem {
  product_name: string;
  unit_price: number;
  quantity: number;
  total_amount?: number;  // Optional, calculated dynamically
}

// Interface for invoices
export interface Invoice {
  id?: number;              // Optional for new invoices
  number: string;
  date: string;             // ISO string or Date
  reference?: string;
  customer_name: string;
  subtotal_amount?: number; // Optional, calculated dynamically
  gst_amount?: number;      // Optional
  total_amount?: number;    // Optional
  items: InvoiceItem[];
}

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  private apiUrl = 'http://127.0.0.1:8000/api/invoices';

  constructor(private http: HttpClient) {}

  // Get invoices (extract 'data' from paginated backend)
  getInvoices(): Observable<Invoice[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.data)  // <- IMPORTANT: extract the array
    );
  }

  // Get a single invoice by ID
  getInvoiceById(id: number): Observable<Invoice> {
    return this.http.get<Invoice>(`${this.apiUrl}/${id}`);
  }

  // Create new invoice
  createInvoice(invoice: Invoice): Observable<Invoice> {
    return this.http.post<Invoice>(this.apiUrl, invoice);
  }

  // Update existing invoice
  updateInvoice(id: number, invoice: Invoice): Observable<Invoice> {
    return this.http.put<Invoice>(`${this.apiUrl}/${id}`, invoice);
  }

  // Delete invoice
  deleteInvoice(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
