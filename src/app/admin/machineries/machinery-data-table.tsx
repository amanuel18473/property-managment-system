"use client";

import { useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  useReactTable,
  ColumnDef,
  ColumnFiltersState,
  SortingState,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchQuery: string;
  currentPage: number;
  setCurrentPage: (value: number) => void;
  itemsPerPage: number;
  setItemsPerPage: (value: number) => void;
  statusFilter: string | null;
  categoryFilter: string | null;
  totalItems: number;
}

export function MachineryDataTable<TData, TValue>({
  columns,
  data,
  searchQuery,
  currentPage,
  setCurrentPage,
  itemsPerPage,
  setItemsPerPage,
  statusFilter,
  categoryFilter,
  totalItems,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const table = useReactTable({
    data,
    columns,
    manualPagination: true,
    state: {
      sorting,
      columnFilters,
      pagination: {
        pageIndex: currentPage - 1,
        pageSize: itemsPerPage,
      },
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    pageCount: totalPages,
  });

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleItemsPerPageChange = (value: string) => {
    const newPageSize = Number(value);
    setItemsPerPage(newPageSize);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-4">
      <div className="relative border rounded-lg">
        <div className="overflow-x-auto max-h-fit min-h-1/2">
          <Table className="min-h-1/2">
            <TableHeader className="sticky top-0 bg-background z-10">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header, index) => (
                    <TableHead
                      key={header.id}
                      className={cn(
                        index === headerGroup.headers.length - 1 &&
                          "sticky right-0 bg-background z-20"
                      )}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {data.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} className="hover:bg-muted/50">
                    {row.getVisibleCells().map((cell, index) => (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          index === row.getVisibleCells().length - 1 &&
                            "sticky right-0 bg-background z-10"
                        )}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    No results found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="flex-grow"></div>

      <div className="flex items-center justify-between">
        <div className="flex flex-col w-full items-center gap-4 md:flex-row md:justify-end md:items-center md:gap-8 px-2 py-3 bg-muted/40 rounded-lg shadow-inner border">
          <div className="flex-1 text-sm text-muted-foreground">
            Showing {data.length} of {totalItems} items
            {(searchQuery || statusFilter || categoryFilter) && " (filtered)"}
          </div>
          {/* Rows per page */}
          <div className="flex items-center gap-2 bg-background px-3 py-1 rounded-md shadow-sm border">
            <span className="text-xs text-muted-foreground">
              Rows per page:
            </span>
            <Select
              value={`${itemsPerPage}`}
              onValueChange={handleItemsPerPageChange}
            >
              <SelectTrigger className="h-8 w-[80px] border-none focus:ring-2 focus:ring-yellow-400">
                <SelectValue placeholder={`${itemsPerPage}`} />
              </SelectTrigger>
              <SelectContent side="top">
                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                  <SelectItem key={pageSize} value={`${pageSize}`}>
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center gap-4 bg-background px-3 py-1 rounded-md shadow-sm border">
            <Button
              variant="ghost"
              className="h-8 w-8 p-0 text-muted-foreground hover:bg-yellow-100 transition"
              onClick={() => handlePageChange(1)}
              disabled={currentPage <= 1}
              aria-label="First page"
            >
              <ChevronLeft className="h-4 w-4" />
              <ChevronLeft className="h-4 w-4 -ml-2" />
            </Button>
            <Button
              variant="ghost"
              className="h-8 w-8 p-0 text-muted-foreground hover:bg-yellow-100 transition"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-1 px-2">
              <span className="text-sm font-semibold text-yellow-700">
                {currentPage}
              </span>
              <span className="text-xs text-muted-foreground">/</span>
              <span className="text-xs text-muted-foreground">
                {totalPages || 1}
              </span>
            </div>
            <Button
              variant="ghost"
              className="h-8 w-8 p-0 text-muted-foreground hover:bg-yellow-100 transition"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              aria-label="Next page"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              className="h-8 w-8 p-0 text-muted-foreground hover:bg-yellow-100 transition"
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage >= totalPages}
              aria-label="Last page"
            >
              <ChevronRight className="h-4 w-4" />
              <ChevronRight className="h-4 w-4 -mr-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
