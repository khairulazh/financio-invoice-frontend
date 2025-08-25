import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

// Optional: define types for invoices and items
export interface InvoiceItem {
  product_name: string;
  unit_price: number;
  quantity: number;
  total_amount?: number;
}

export interface Invoice {
  id?: number;
  number: string;
  date: string;
  reference?: string;
  customer_name: string;
  subtotal_amount?: number;
  gst_amount?: number;
  total_amount?: number;
  items: InvoiceItem[];
}

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  // URL of your Laravel backend API
  private apiUrl = 'http://127.0.0.1:8000/api/invoices';

  // Optional: default HTTP headers
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) {}

  // Get all invoices (with pagination if Laravel returns)
  getInvoices(): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(this.apiUrl, this.httpOptions);
  }

  // Get single invoice by ID
  getInvoiceById(id: number): Observable<Invoice> {
    return this.http.get<Invoice>(`${this.apiUrl}/${id}`, this.httpOptions);
  }

  // Create a new invoice
  createInvoice(invoice: Invoice): Observable<Invoice> {
    return this.http.post<Invoice>(this.apiUrl, invoice, this.httpOptions);
  }

  // Update an existing invoice
  updateInvoice(id: number, invoice: Invoice): Observable<Invoice> {
    return this.http.put<Invoice>(`${this.apiUrl}/${id}`, invoice, this.httpOptions);
  }

  // Delete an invoice
  deleteInvoice(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, this.httpOptions);
  }
}
