import type { IContactMessage } from '@dt-academy/types';

function cell(value: string): string {
  // Quote every cell; double inner quotes. A leading = + - @ would run as a formula in Excel.
  const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

/** Messages as a CSV that opens correctly in Excel, Amharic included (UTF-8 with BOM). */
export function messagesToCsv(rows: IContactMessage[]): string {
  const head = ['Received', 'Form', 'Name', 'Phone', 'Email', 'Message', 'Sent to Telegram', 'Answered on', 'Answered by'];
  const lines = rows.map((m) =>
    [
      new Date(m.createdAt).toLocaleString(),
      m.topic === 'alumni' ? 'Alumni' : 'Contact',
      m.name,
      m.phone,
      m.email ?? '',
      m.message,
      m.telegramSent ? 'yes' : 'no',
      m.handledAt ? new Date(m.handledAt).toLocaleDateString() : '',
      m.handledByName ?? '',
    ]
      .map(cell)
      .join(','),
  );
  return '\uFEFF' + [head.map(cell).join(','), ...lines].join('\r\n');
}

export function downloadText(filename: string, text: string, type = 'text/csv;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
