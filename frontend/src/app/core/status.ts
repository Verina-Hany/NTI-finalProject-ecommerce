
export const ORDER_STATUSES = [
  'Pending', 'Preparing', 'Shipped', 'Delivered',
  'Rejected', 'Cancelled by Admin', 'Cancelled by User', 'Refund'
];

export function statusClass(status: string): string {
  const colors: Record<string, string> = {
    'Pending': 'bg-warning text-dark',
    'Preparing': 'bg-info text-dark',
    'Shipped': 'bg-primary',
    'Delivered': 'bg-success',
    'Rejected': 'bg-danger',
    'Cancelled by Admin': 'bg-secondary',
    'Cancelled by User': 'bg-secondary',
    'Refund': 'bg-dark'
  };
  return colors[status] ?? 'bg-secondary';
}

export function slugify(text: string): string {         
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

export function stars(n: number): string {
  return '★'.repeat(n) + '☆'.repeat(5 - n);
}
