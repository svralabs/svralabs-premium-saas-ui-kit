import React from 'react';
import styles from '../styles/billing.module.css';

export default function InvoiceTable({ invoices }) {
  return (
    <div className={styles.invoiceTable}>
      <div className={styles.invoiceTableHeader}>
        <div className={styles.invoiceTableCell}>Date</div>
        <div className={styles.invoiceTableCell}>Amount</div>
        <div className={styles.invoiceTableCell}>Status</div>
        <div className={styles.invoiceTableCell}>Download</div>
      </div>
      {invoices.map((invoice, index) => (
        <div key={index} className={styles.invoiceTableRow}>
          <div className={styles.invoiceTableCell}>{invoice.date}</div>
          <div className={styles.invoiceTableCell}>${invoice.amount}</div>
          <div className={styles.invoiceTableCell}>
            <span className={`material-symbols-outlined ${invoice.status === 'Paid' ? 'text-green-500' : 'text-yellow-500'}`}>
              {invoice.status === 'Paid' ? 'check_circle' : 'pending'}
            </span>
            {invoice.status}
          </div>
          <div className={styles.invoiceTableCell}>
            <a href={invoice.downloadUrl} download>
              <span className="material-symbols-outlined">download</span>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
