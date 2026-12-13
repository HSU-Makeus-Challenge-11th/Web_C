"use client";

import { cn } from "../../utils/cn";

const MAX_VISIBLE_PAGES = 5; // 한 번에 보여줄 페이지 버튼 수
const TMDB_MAX_PAGE = 500; // TMDB는 500페이지까지만 요청할 수 있음

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const lastPage = Math.min(totalPages, TMDB_MAX_PAGE);
  // 현재 페이지가 가운데 오도록 하되, 1 ~ lastPage 범위를 벗어나지 않게 함
  const firstVisiblePage = Math.max(
    1,
    Math.min(currentPage - 2, lastPage - MAX_VISIBLE_PAGES + 1),
  );
  const pages = Array.from(
    { length: Math.min(MAX_VISIBLE_PAGES, lastPage) },
    (_, index) => firstVisiblePage + index,
  );

  return (
    <nav className="flex h-9 items-center justify-center gap-3">
      <button
        type="button"
        className="disabled:opacity-30"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <img className="size-6" src="/icons/chevron-left.svg" alt="이전" />
      </button>
      <div className="flex items-center gap-1">
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={cn(
              "size-9 rounded-[7px] text-[13px] font-bold text-[#606774]",
              page === currentPage && "bg-[#17191e] text-white"
            )}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="disabled:opacity-30"
        disabled={currentPage >= lastPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <img className="size-6" src="/icons/chevron-right.svg" alt="다음" />
      </button>
    </nav>
  );
}

export default Pagination;