import React from 'react';
import { Search } from 'lucide-react';
import LoadingSpinner from './LoadingSpinner';
import EmptyState from './EmptyState';
import Pagination from './Pagination';

export default function DataTable({
  columns = [],
  data = [],
  isLoading = false,
  searchQuery = '',
  onSearchChange = null,
  searchPlaceholder = 'Search records...',
  filterSlot = null,
  pagination = null,
  emptyMessage = 'No records found',
  emptyTitle = 'No entries yet',
  onRowClick = null,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      {/* Search & Filter Toolbar */}
      {(onSearchChange || filterSlot) && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
        }}>
          {onSearchChange ? (
            <div style={{ position: 'relative', width: 280, maxWidth: '100%' }}>
              <Search
                size={16}
                color="var(--ag-text-muted, #849387)"
                style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="ag-input"
                style={{ paddingLeft: '2rem', height: 36, fontSize: '0.8125rem' }}
              />
            </div>
          ) : <div />}

          {filterSlot && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {filterSlot}
            </div>
          )}
        </div>
      )}

      {/* Table Container */}
      <div className="ag-table-container">
        <table className="ag-table">
          <thead>
            <tr>
              {columns.map((col, idx) => (
                <th
                  key={col.key || col.id || col.label || col.header || idx}
                  style={{ width: col.width || 'auto', textAlign: col.align || 'left' }}
                >
                  {col.label ?? col.header ?? ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={columns.length} style={{ padding: '3rem 1rem', textAlign: 'center' }}>
                  <LoadingSpinner text="Fetching real-time records..." />
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ padding: '1rem' }}>
                  <EmptyState title={emptyTitle} message={emptyMessage} />
                </td>
              </tr>
            ) : (
              data.map((item, index) => (
                <tr
                  key={item.id || index}
                  onClick={() => onRowClick && onRowClick(item)}
                  style={{ cursor: onRowClick ? 'pointer' : 'default' }}
                >
                  {columns.map((col, cIdx) => (
                    <td
                      key={col.key || col.id || col.label || col.header || cIdx}
                      style={{ textAlign: col.align || 'left' }}
                    >
                      {col.render
                        ? col.render(item, index)
                        : col.accessor
                        ? (typeof col.accessor === 'function' ? col.accessor(item, index) : item[col.accessor] ?? '—')
                        : (col.key ? item[col.key] : '—') ?? '—'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {pagination && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalItems}
          perPage={pagination.perPage}
          onPageChange={pagination.onPageChange}
        />
      )}
    </div>
  );
}
