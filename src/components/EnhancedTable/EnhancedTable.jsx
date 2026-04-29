import React, { useState, useMemo } from 'react';
import './EnhancedTable.css';

const EnhancedTable = ({
  data = [],
  columns = [],
  title = '',
  searchable = false,
  sortable = false,
  filterable = false,
  pagination = false,
  pageSize = 10,
  onRowClick = null,
  onEdit = null,
  onDelete = null,
  onView = null,
  emptyMessage = 'Tidak ada data tersedia',
  loading = false,
  className = ''
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [filterConfig, setFilterConfig] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]);

  
  const filteredData = useMemo(() => {
    let filtered = [...data];

   
    if (searchTerm && searchable) {
      filtered = filtered.filter(row =>
        columns.some(column => {
          const value = row[column.key];
          return value && value.toString().toLowerCase().includes(searchTerm.toLowerCase());
        })
      );
    }

    
    if (filterable && Object.keys(filterConfig).length > 0) {
      filtered = filtered.filter(row =>
        Object.entries(filterConfig).every(([key, value]) => {
          if (!value) return true;
          return row[key] === value;
        })
      );
    }

    
    if (sortable && sortConfig.key) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
        }

        const aString = aValue.toString().toLowerCase();
        const bString = bValue.toString().toLowerCase();
        
        if (sortConfig.direction === 'asc') {
          return aString.localeCompare(bString);
        } else {
          return bString.localeCompare(aString);
        }
      });
    }

    return filtered;
  }, [data, searchTerm, sortConfig, filterConfig, searchable, filterable, sortable, columns]);

 
  const paginatedData = useMemo(() => {
    if (!pagination) return filteredData;
    
    const startIndex = (currentPage - 1) * pageSize;
    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, currentPage, pageSize, pagination]);

  const totalPages = Math.ceil(filteredData.length / pageSize);


  const handleSort = (key) => {
    if (!sortable) return;
    
    setSortConfig(prevConfig => ({
      key,
      direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  
  const handleFilter = (key, value) => {
    setFilterConfig(prev => ({
      ...prev,
      [key]: value
    }));
    setCurrentPage(1); 
  };

  
  const handleSelectRow = (id, checked) => {
    setSelectedRows(prev =>
      checked
        ? [...prev, id]
        : prev.filter(rowId => rowId !== id)
    );
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRows(paginatedData.map(row => row.id));
    } else {
      setSelectedRows([]);
    }
  };

  
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  
  const renderCell = (row, column) => {
    const value = row[column.key];
    
    if (column.render) {
      return column.render(value, row);
    }

    if (column.type === 'date' && value) {
      return new Date(value).toLocaleDateString('id-ID');
    }

    if (column.type === 'currency' && value) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR'
      }).format(value);
    }

    if (column.type === 'badge' && value) {
      return (
        <span className={`badge ${column.badgeClass || 'default'}`}>
          {value}
        </span>
      );
    }

    return value || '-';
  };

  
  const getFilterOptions = (key) => {
    const uniqueValues = [...new Set(data.map(row => row[key]).filter(Boolean))];
    return uniqueValues.sort();
  };

  if (loading) {
    return (
      <div className={`enhanced-table-container ${className}`}>
        <div className="table-loading">
          <div className="spinner"></div>
          <p>Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`enhanced-table-container ${className}`}>
      {title && (
        <div className="table-header">
          <h3>{title}</h3>
          <div className="table-info">
            {filteredData.length} dari {data.length} data
          </div>
        </div>
      )}

     
      {(searchable || filterable) && (
        <div className="table-controls">
          {searchable && (
            <div className="search-control">
              <input
                type="text"
                placeholder="Cari data..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          )}

          {filterable && (
            <div className="filter-controls">
              {columns.filter(col => col.filterable).map(column => (
                <select
                  key={column.key}
                  onChange={(e) => handleFilter(column.key, e.target.value)}
                  className="filter-select"
                  value={filterConfig[column.key] || ''}
                >
                  <option value="">Filter {column.title}</option>
                  {getFilterOptions(column.key).map(option => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ))}
            </div>
          )}
        </div>
      )}

     
      <div className="table-wrapper">
        <table className="enhanced-table">
          <thead>
            <tr>
              {selectedRows.length > 0 && (
                <th className="select-column">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === paginatedData.length}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                </th>
              )}
              {columns.map(column => (
                <th
                  key={column.key}
                  className={sortable ? 'sortable' : ''}
                  onClick={() => sortable && handleSort(column.key)}
                >
                  {column.title}
                  {sortable && sortConfig.key === column.key && (
                    <span className={`sort-indicator ${sortConfig.direction}`}>
                      {sortConfig.direction === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </th>
              ))}
              {(onEdit || onDelete || onView) && <th className="actions-column">Aksi</th>}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map(row => (
                <tr
                  key={row.id}
                  className={onRowClick ? 'clickable' : ''}
                  onClick={() => onRowClick && onRowClick(row)}
                >
                  {selectedRows.length > 0 && (
                    <td className="select-column">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(row.id)}
                        onChange={(e) => handleSelectRow(row.id, e.target.checked)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                  )}
                  {columns.map(column => (
                    <td key={column.key} className={column.className}>
                      {renderCell(row, column)}
                    </td>
                  ))}
                  {(onEdit || onDelete || onView) && (
                    <td className="actions-column">
                      <div className="action-buttons">
                        {onView && (
                          <button
                            className="btn-action btn-view"
                            onClick={(e) => {
                              e.stopPropagation();
                              onView(row);
                            }}
                            title="Lihat Detail"
                          >
                            👁️
                          </button>
                        )}
                        {onEdit && (
                          <button
                            className="btn-action btn-edit"
                            onClick={(e) => {
                              e.stopPropagation();
                              onEdit(row);
                            }}
                            title="Edit"
                          >
                            ✏️
                          </button>
                        )}
                        {onDelete && (
                          <button
                            className="btn-action btn-delete"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDelete(row);
                            }}
                            title="Hapus"
                          >
                            🗑️
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + (onEdit || onDelete || onView ? 1 : 0) + (selectedRows.length > 0 ? 1 : 0)}>
                  <div className="empty-state">
                    <div className="empty-icon">📄</div>
                    <p>{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

     
      {pagination && totalPages > 1 && (
        <div className="table-pagination">
          <div className="pagination-info">
            Menampilkan {((currentPage - 1) * pageSize) + 1}-{Math.min(currentPage * pageSize, filteredData.length)} dari {filteredData.length} data
          </div>
          <div className="pagination-controls">
            <button
              className="btn-pagination"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            
            <div className="page-numbers">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    className={`btn-page ${currentPage === pageNum ? 'active' : ''}`}
                    onClick={() => handlePageChange(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
            
            <button
              className="btn-pagination"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedTable;
