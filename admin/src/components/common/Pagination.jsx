import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button';

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  perPage = 20,
  onPageChange,
}) {
  if (totalPages <= 1 && totalItems <= perPage) return null;

  const start = (currentPage - 1) * perPage + 1;
  const end = Math.min(currentPage * perPage, totalItems);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.85rem 0.5rem',
      flexWrap: 'wrap',
      gap: '0.75rem',
      color: 'var(--ag-text-secondary, #65776A)',
      fontSize: '0.8125rem',
    }}>
      <div>
        Showing <strong style={{ color: 'var(--ag-text-primary, #19372A)' }}>{totalItems > 0 ? start : 0}</strong> to{' '}
        <strong style={{ color: 'var(--ag-text-primary, #19372A)' }}>{end}</strong> of{' '}
        <strong style={{ color: 'var(--ag-text-primary, #19372A)' }}>{totalItems}</strong> entries
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
        <Button
          variant="secondary"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          icon={<ChevronLeft size={16} />}
        >
          Previous
        </Button>

        <span style={{ padding: '0 0.5rem', fontWeight: 600, color: 'var(--ag-text-primary, #19372A)' }}>
          Page {currentPage} of {Math.max(1, totalPages)}
        </span>

        <Button
          variant="secondary"
          size="sm"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          icon={<ChevronRight size={16} />}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
