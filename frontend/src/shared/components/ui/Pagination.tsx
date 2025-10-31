import React from 'react';

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  total: number;
  from: number;
  to: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  lastPage,
  total,
  from,
  to,
  onPageChange,
}) => {
  const getPageNumbers = (maxVisible: number) => {
    const pages = [];
    
    if (lastPage <= maxVisible) {
      for (let i = 1; i <= lastPage; i++) {
        pages.push(i);
      }
      return pages;
    }
    
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(lastPage, start + maxVisible - 1);
    
    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-3 bg-white border-t border-gray-200 gap-3">
      <div className="flex items-center text-sm text-gray-700 order-2 sm:order-1">
        <span>
          Mostrando <span className="font-medium">{from || 0}</span> a{' '}
          <span className="font-medium">{to || 0}</span> de{' '}
          <span className="font-medium">{total}</span> resultados
        </span>
      </div>
      
      <div className="flex items-center space-x-1 sm:space-x-2 order-1 sm:order-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-2 sm:px-3 py-1 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <span className="hidden sm:inline">Anterior</span>
          <span className="sm:hidden">‹</span>
        </button>
        
        {/* Mobile: Show 3 pages */}
        <div className="flex items-center space-x-1 sm:hidden">
          {getPageNumbers(3).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-2 py-1 text-sm font-medium rounded-md cursor-pointer ${
                page === currentPage
                  ? 'text-indigo-600 bg-indigo-50 border border-indigo-300'
                  : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
        
        {/* Desktop: Show 5 pages */}
        <div className="hidden sm:flex items-center space-x-2">
          {getPageNumbers(5).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-3 py-1 text-sm font-medium rounded-md cursor-pointer ${
                page === currentPage
                  ? 'text-indigo-600 bg-indigo-50 border border-indigo-300'
                  : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
        
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === lastPage}
          className="px-2 sm:px-3 py-1 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          <span className="hidden sm:inline">Siguiente</span>
          <span className="sm:hidden">›</span>
        </button>
      </div>
    </div>
  );
};

export default Pagination;