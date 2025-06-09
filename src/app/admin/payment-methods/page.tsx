"use client";

import { Suspense, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, RefreshCcw, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useDebounce } from "use-debounce";
import { PaymentMethodForm } from "@/components/payment-methods/payment-method-form";
import {
  useGetPaymentMethods,
  useCreatePaymentMethod,
  useUpdatePaymentMethod,
  useDeletePaymentMethod,
} from "@/hooks/payment-methods/usePaymentMethods";

export function PaymentMethodsPageContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<any>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [debouncedSearch] = useDebounce(searchQuery, 500);

  const {
    data: paymentMethods = [],
    isLoading,

    isFetching,
    refetch,
  } = useGetPaymentMethods();

  const createPaymentMethod = useCreatePaymentMethod();
  const updatePaymentMethod = useUpdatePaymentMethod();
  const deletePaymentMethod = useDeletePaymentMethod();

  const clearAllFilters = () => {
    setSearchQuery("");
  };

  const filteredPaymentMethods = paymentMethods.filter((method) =>
    method.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const handleSubmit = (data: { name: string; accountNumber: string }) => {
    if (selectedPaymentMethod) {
      updatePaymentMethod.mutate(
        {
          id: selectedPaymentMethod._id,
          data,
        },
        {
          onSuccess: () => {
            setIsDialogOpen(false);
            setSelectedPaymentMethod(null);
          },
        }
      );
    } else {
      createPaymentMethod.mutate(data, {
        onSuccess: () => {
          setIsDialogOpen(false);
        },
      });
    }
  };

  const handleDelete = () => {
    if (selectedPaymentMethod) {
      deletePaymentMethod.mutate(selectedPaymentMethod._id, {
        onSuccess: () => {
          setShowDeleteDialog(false);
          setSelectedPaymentMethod(null);
        },
      });
    }
  };

  return (
    <Card className="min-h-[calc(100vh-5rem)]">
      <CardHeader>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-2xl font-bold">
              Payment Methods
            </CardTitle>
            {!isLoading && (
              <p className="text-muted-foreground text-sm">
                {paymentMethods.length} total payment methods
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <Button
              variant="outline"
              onClick={() => {
                setSelectedPaymentMethod(null);
                setIsDialogOpen(true);
              }}
              className="h-9"
            >
              <PlusCircle className="mr-2 h-4 w-4" /> Add Payment Method
            </Button>

            <Button
              variant="outline"
              onClick={() => refetch()}
              className="h-9"
              disabled={isFetching}
            >
              <RefreshCcw
                className={`mr-2 h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
              />
              {isFetching ? "Refreshing..." : "Refresh"}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search payment methods..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8"
                disabled={isFetching}
              />
              {isFetching && (
                <div className="absolute right-2 top-2.5">
                  <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {searchQuery && (
                <Button variant="outline" onClick={clearAllFilters} size="icon">
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bank Name</TableHead>
                  <TableHead>Account Number</TableHead>
                  <TableHead>Created By</TableHead>
                  <TableHead>Created At</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell>
                        <Skeleton className="h-4 w-[200px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[150px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[150px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[100px]" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-[100px]" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : filteredPaymentMethods.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8">
                      <div className="text-muted-foreground">
                        {searchQuery
                          ? "No payment methods match your search"
                          : "No payment methods found"}
                      </div>
                      {searchQuery && (
                        <Button
                          variant="link"
                          onClick={clearAllFilters}
                          className="mt-2"
                        >
                          Clear search
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPaymentMethods.map((method) => (
                    <TableRow key={method._id}>
                      <TableCell className="font-medium">
                        {method.name}
                      </TableCell>
                      <TableCell>{method.accountNumber}</TableCell>
                      <TableCell>{method.createdBy.fullName}</TableCell>
                      <TableCell>
                        {new Date(method.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedPaymentMethod(method);
                            setIsDialogOpen(true);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => {
                            setSelectedPaymentMethod(method);
                            setShowDeleteDialog(true);
                          }}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>

      {/* Add/Edit Payment Method Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedPaymentMethod
                ? "Edit Payment Method"
                : "Add Payment Method"}
            </DialogTitle>
          </DialogHeader>
          <PaymentMethodForm
            onSubmit={handleSubmit}
            defaultValues={
              selectedPaymentMethod
                ? {
                    name: selectedPaymentMethod.name,
                    accountNumber:
                      selectedPaymentMethod.accountNumber.toString(),
                  }
                : undefined
            }
            isLoading={
              createPaymentMethod.isPending || updatePaymentMethod.isPending
            }
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Payment Method</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this payment method? This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-500 hover:bg-red-600 text-white"
              onClick={handleDelete}
              disabled={deletePaymentMethod.isPending}
            >
              {deletePaymentMethod.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

export default function PaymentMethodsPage(children: React.ReactNode) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
