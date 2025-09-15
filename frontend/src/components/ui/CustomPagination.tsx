import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  } from "@/components/ui/pagination";

  interface CustomPaginationProps {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  }

  export const CustomPagination = ({
    page,
    totalPages,
    onPageChange,
  }: CustomPaginationProps) => {
    const handlePrevious = () => {
      onPageChange(Math.max(1, page - 1));
    };

    const handleNext = () => {
      onPageChange(Math.min(totalPages, page + 1));
    };

    return (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious onClick={handlePrevious} />
          </PaginationItem>
          {Array.from({ length: totalPages }, (_, i) => (
            <PaginationItem key={i}>
              <PaginationLink
                isActive={page === i + 1}
                onClick={() => onPageChange(i + 1)}
              >
                {i + 1}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext onClick={handleNext} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  };
