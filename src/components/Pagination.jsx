import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

const activeClasses =
  " !border-transparent !bg-gradient-to-br !from-[var(--red)] " +
  "!to-[var(--red-dark)] !text-white " +
  "shadow-[0_2px_10px_var(--red-glow)]";

const baseClasses =
  "flex h-9 w-9 items-center justify-center rounded-lg " +
  "cursor-pointer text-[0.83rem] font-medium font-['Inter'] " +
  "transition-all duration-300";

const lightClasses =
  "border border-black/[0.09] bg-black/[0.04] text-[#6b7a8d] " +
  "hover:border-[rgba(230,57,70,0.25)] " +
  "hover:bg-[rgba(230,57,70,0.08)] hover:text-[#1a1d2e]";

const darkClasses =
  "border border-white/[0.09] bg-white/[0.05] text-[#5a6a7e] " +
  "hover:border-[rgba(230,57,70,0.33)] " +
  "hover:bg-[rgba(230,57,70,0.14)] hover:text-white";

const Pagination = ({ results, currentPage, onPageChange, theme }) => {
  const totalPagesCount = Math.ceil(results / 10);
  const safePage = Math.min(Math.max(1, currentPage), totalPagesCount);

  const generatePagination = (currPage, totalPages) => {
    const visiblePages = 6;

    if (totalPages <= visiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    let pageList;

    if (currPage <= 3) {
      pageList = [1, 2, 3, 4, "...", totalPages];
    } else if (currPage >= totalPages - 2) {
      pageList = [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    } else {
      pageList = [
        1,
        "...",
        currPage - 1,
        currPage,
        currPage + 1,
        "...",
        totalPages,
      ];
    }

    return pageList;
  };

  const handlePageAction = (action) => {
    if (action === 'next' && safePage < totalPagesCount) {
      onPageChange(safePage + 1);
    }
    if (action === 'prev' && safePage > 1) {
      onPageChange(safePage - 1);
    }
    if (action === 'first') {
      onPageChange(1);
    }
    if (action === 'last') {
      onPageChange(totalPagesCount);
    }
  };

  return (
    <div
      className={`pagination-wrapper ${
        theme === "dark" ? "pagination-dark" : "pagination-light"
      }`}
    >
      <div className="flex flex-wrap list-none items-center justify-center gap-1">
        {/* First page */}
        <button
          type="button"
          className={[baseClasses, theme === "dark" ? darkClasses : lightClasses].join(" ")}
          onClick={() => handlePageAction('first')}
          disabled={safePage === 1}
          aria-label="First page"
          title="First page"
        >
          <ChevronsLeft size={18} />
        </button>

        {/* Previous page */}
        <button
          type="button"
          className={[baseClasses, theme === "dark" ? darkClasses : lightClasses].join(" ")}
          onClick={() => handlePageAction('prev')}
          disabled={safePage === 1}
          aria-label="Previous page"
          title="Previous page"
        >
          <ChevronLeft size={18} />
        </button>

        {generatePagination(safePage, totalPagesCount).map((page, i) => {
          if (page === "...") {
            return <span key={`ellipsis-${i}`}>...</span>;
          }
          const isActive = safePage === page;
          return (
            <button
              type="button"
              key={page}
              className={[
                baseClasses,
                theme === "dark" ? darkClasses : lightClasses,
                isActive ? activeClasses : "",
              ].join(" ")}
              onClick={() => onPageChange(page)}
              aria-current={isActive ? "page" : undefined}
            >
              {page}
            </button>
          );
        })}

        {/* Next page */}
        <button
          type="button"
          className={[baseClasses, theme === "dark" ? darkClasses : lightClasses].join(" ")}
          onClick={() => handlePageAction('next')}
          disabled={safePage === totalPagesCount}
          aria-label="Next page"
          title="Next page"
        >
          <ChevronRight size={18} />
        </button>

        {/* Last page */}
        <button
          type="button"
          className={[baseClasses, theme === "dark" ? darkClasses : lightClasses].join(" ")}
          onClick={() => handlePageAction('last')}
          disabled={safePage === totalPagesCount}
          aria-label="Last page"
          title="Last page"
        >
          <ChevronsRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
