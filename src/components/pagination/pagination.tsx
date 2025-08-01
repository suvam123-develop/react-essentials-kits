import React from 'react';
import { usePagination, DOTS } from '../../hooks/usePagination';
import "./pagination.css"
type PaginationProps = {
  onPageChange: (page: number) => void;
  totalCount: number;
  currentPage: number;
  pageSize: number;
  className?: string;
  siblingCount?: number;
};

const Pagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalCount,
  currentPage,
  pageSize,
  className = '',
  siblingCount = 2,
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize,
  });

  if (currentPage === 0 || (paginationRange?.length ?? 0) < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  const lastPage = paginationRange?.[paginationRange.length - 1];

  const getClassNames = (base: string, conditions: Record<string, boolean>) => {
    return [
      base,
      ...Object.entries(conditions).filter(([_, cond]) => cond).map(([cls]) => cls),
    ].join(' ');
  };

  return (
    <ul className={`pagination-container ${className}`}>
      {/* Left Arrow */}
      <li
        className={getClassNames('pagination-item', { disabled: currentPage === 1 })}
        onClick={currentPage === 1 ? undefined : onPrevious}
        style={{ cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
      >
        <div className="arrow left" />
      </li>

      {paginationRange?.map((pageNumber, idx) =>
        pageNumber === DOTS ? (
          <li key={`dots-${idx}`} className="pagination-item dots">
            &#8230;
          </li>
        ) : (
          <li
            key={pageNumber}
            className={getClassNames('pagination-item', {
              selected: pageNumber === currentPage,
            })}
            onClick={() => onPageChange(Number(pageNumber))}
          >
            {pageNumber}
          </li>
        )
      )}

      {/* Right Arrow */}
      <li
        className={getClassNames('pagination-item', { disabled: currentPage === lastPage })}
        onClick={currentPage === lastPage ? undefined : onNext}
        style={{ cursor: currentPage === lastPage ? 'not-allowed' : 'pointer' }}
      >
        <div className="arrow right" />
      </li>
    </ul>
  );
};

export default Pagination;
