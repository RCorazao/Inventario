import React, { useState, useRef, useEffect } from 'react';

interface Option {
  value: string | number;
  label: string;
}

interface InfiniteSelectProps {
  options: Option[];
  value: string | number;
  onChange: (value: string | number) => void;
  onLoadMore: () => void;
  hasMore: boolean;
  isLoading: boolean;
  placeholder?: string;
  className?: string;
  error?: boolean;
  name?: string;
  id?: string;
}

const InfiniteSelect: React.FC<InfiniteSelectProps> = ({
  options,
  value,
  onChange,
  onLoadMore,
  hasMore,
  isLoading,
  placeholder = 'Selecciona una opción',
  className = '',
  error = false,
  name,
  id,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const selectRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);

  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedOption = options.find(option => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollHeight - scrollTop <= clientHeight + 10 && hasMore && !isLoading) {
      onLoadMore();
    }
  };

  const handleOptionClick = (optionValue: string | number) => {
    onChange(optionValue);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div ref={selectRef} className="relative">
      <input type="hidden" name={name} value={value} />
      <div
        id={id}
        className={`w-full px-3 py-2 border-2 rounded-lg text-base transition-colors focus:outline-none cursor-pointer ${
          error 
            ? 'border-red-500 focus:border-red-500' 
            : 'border-gray-300 focus:border-indigo-500'
        } ${className}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedOption ? selectedOption.label : placeholder}
        <span className="float-right">▼</span>
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-hidden">
          <div className="p-2 border-b">
            <input
              type="text"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          
          <div
            ref={optionsRef}
            className="overflow-y-auto max-h-48"
            onScroll={handleScroll}
          >
            {filteredOptions.map((option) => (
              <div
                key={option.value}
                className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                onClick={() => handleOptionClick(option.value)}
              >
                {option.label}
              </div>
            ))}
            
            {isLoading && (
              <div className="px-3 py-2 text-center text-gray-500 text-sm">
                <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
              </div>
            )}
            
            {!hasMore && filteredOptions.length > 0 && (
              <div className="px-3 py-2 text-center text-gray-500 text-xs">
                No hay más opciones
              </div>
            )}
            
            {filteredOptions.length === 0 && !isLoading && (
              <div className="px-3 py-2 text-center text-gray-500 text-sm">
                No se encontraron opciones
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default InfiniteSelect;