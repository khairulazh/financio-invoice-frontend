import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InvoiceService, Invoice, InvoiceItem } from '../../services/invoice.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-invoice-create',
  standalone: true,
  templateUrl: './invoice-create.component.html',
  styleUrls: ['./invoice-create.component.css'],
  imports: [CommonModule, FormsModule]
})
export class InvoiceCreateComponent {
  invoice: Invoice = { number:'', customer_name:'', date:'', items:[] };
  editing = false;
  invoiceId: number | null = null;
  readonly GST_RATE = 0.06;

  constructor(private invoiceService: InvoiceService, private router: Router, private route: ActivatedRoute) {
    this.route.queryParams.subscribe(params => {
      if(params['id']) { this.editing = true; this.invoiceId = +params['id']; this.loadInvoice(this.invoiceId); }
      else { this.addItem(); }
    });
  }

  loadInvoice(id: number) { this.invoiceService.getInvoiceById(id).subscribe(res=>this.invoice=res); }
  addItem() { this.invoice.items.push({ product_name:'', unit_price:0, quantity:1 }); }
  removeItem(i:number) { this.invoice.items.splice(i,1); }
  calculateLineTotal(item:any) { return item.unit_price*item.quantity; }
  calculateSubtotal() { return this.invoice.items.reduce((sum:any,item:any)=>sum+this.calculateLineTotal(item),0); }
  calculateGST() { return this.calculateSubtotal()*this.GST_RATE; }
  calculateTotal() { return this.calculateSubtotal() + this.calculateGST(); }

  saveInvoice() {
    this.invoice.items.forEach(i=>i.total_amount=this.calculateLineTotal(i));
    const payload = { ...this.invoice, subtotal_amount:this.calculateSubtotal(), gst_amount:this.calculateGST(), total_amount:this.calculateTotal() };
    if(this.editing && this.invoiceId) this.invoiceService.updateInvoice(this.invoiceId,payload).subscribe(()=>this.router.navigate(['/invoices']));
    else this.invoiceService.createInvoice(payload).subscribe(()=>this.router.navigate(['/invoices']));
  }
}
