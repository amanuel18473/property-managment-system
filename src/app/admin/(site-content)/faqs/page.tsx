"use client";
import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Search, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";

interface Faq {
  _id: string;
  question: string;
  answer: string;
}

// Mock data and API functions (replace with your actual API)
const mockFaqs = [
  {
    _id: "1",
    question: "Can I list both properties and machinery for rent or sale?",
    answer:
      "Yes! Our platform allows you to list residential or commercial properties as well as machinery for both rental and sale, all in one place.",
  },
  {
    _id: "2",
    question: "How do I manage my listed items?",
    answer:
      "Once you log in, you'll have access to a dashboard where you can edit, remove, or update the status of your listed properties and machinery.",
  },
  {
    _id: "3",
    question: "Is there a verification process for listings?",
    answer:
      "Yes, to ensure trust and safety, all listings go through a short verification process before being published on the platform.",
  },
  {
    _id: "4",
    question: "Can users contact me directly through the platform?",
    answer:
      "Absolutely. Interested buyers or renters can send you inquiries directly via our built-in messaging system or contact form.",
  },
  {
    _id: "5",
    question: "Do you charge a commission or listing fee?",
    answer:
      "We offer flexible pricing plans. Some basic listings are free, while premium features like boosted visibility or featured spots may include a fee.",
  },
];

// Mock API functions
const getFaqs = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return mockFaqs;
};

const createFaq = async (faq: { question: string; answer: string }) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { ...faq, _id: Date.now().toString() };
};

const updateFaq = async (
  id: string,
  faq: { question: string; answer: string }
) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { ...faq, _id: id };
};

const deleteFaq = async (id: string) => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { message: "FAQ deleted successfully" };
};

// Custom hooks
const useFaqs = () => {
  return useQuery({
    queryKey: ["faqs"],
    queryFn: getFaqs,
  });
};

const useCreateFaq = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createFaq,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
  });
};

const useUpdateFaq = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { question: string; answer: string };
    }) => updateFaq(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
  });
};

const useDeleteFaq = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteFaq,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
  });
};

// Loading skeleton component
const TableSkeleton = () => (
  <div className="space-y-4">
    {[...Array(5)].map((_, i) => (
      <div key={i} className="flex space-x-4">
        <Skeleton className="h-4 flex-1" />
        <Skeleton className="h-4 flex-1" />
        <Skeleton className="h-4 w-24" />
      </div>
    ))}
  </div>
);

// Form component
interface FaqFormProps {
  faq?: Faq | null;
  onSubmit: (data: { question: string; answer: string }) => void;
  onCancel: () => void;
  isLoading: boolean;
  open: boolean;
}

const FaqForm = ({
  faq,
  onSubmit,
  onCancel,
  isLoading,
  open,
}: FaqFormProps) => {
  const [formData, setFormData] = useState({
    question: "",
    answer: "",
  });

  const [errors, setErrors] = useState<{ question?: string; answer?: string }>(
    {}
  );

  // Update form data when faq prop changes
  React.useEffect(() => {
    if (faq) {
      setFormData({
        question: faq.question,
        answer: faq.answer,
      });
    } else {
      setFormData({
        question: "",
        answer: "",
      });
    }
  }, [faq]);

  const validateForm = () => {
    const newErrors: { question?: string; answer?: string } = {};
    if (!formData.question.trim()) newErrors.question = "Question is required";
    if (!formData.answer.trim()) newErrors.answer = "Answer is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onCancel}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{faq ? "Edit FAQ" : "Add New FAQ"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="question">Question</Label>
            <Input
              id="question"
              value={formData.question}
              onChange={(e) =>
                setFormData({ ...formData, question: e.target.value })
              }
              className={errors.question ? "border-red-500" : ""}
              placeholder="Enter your question here..."
            />
            {errors.question && (
              <p className="text-sm text-red-600">{errors.question}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="answer">Answer</Label>
            <Textarea
              id="answer"
              value={formData.answer}
              onChange={(e) =>
                setFormData({ ...formData, answer: e.target.value })
              }
              className={errors.answer ? "border-red-500" : ""}
              placeholder="Enter the answer here..."
              rows={6}
            />
            {errors.answer && (
              <p className="text-sm text-red-600">{errors.answer}</p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {faq ? "Update FAQ" : "Create FAQ"}
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Main component
const FaqManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingFaq, setEditingFaq] = useState<Faq | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: faqs = [], isLoading, error } = useFaqs();
  const createMutation = useCreateFaq();
  const updateMutation = useUpdateFaq();
  const deleteMutation = useDeleteFaq();

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreate = (data: { question: string; answer: string }) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        setShowForm(false);
      },
    });
  };

  const handleEdit = (faq: Faq) => {
    setEditingFaq(faq);
    setShowForm(true);
  };

  const handleUpdate = (data: { question: string; answer: string }) => {
    if (editingFaq) {
      updateMutation.mutate(
        { id: editingFaq._id, data },
        {
          onSuccess: () => {
            setShowForm(false);
            setEditingFaq(null);
          },
        }
      );
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this FAQ?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingFaq(null);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-red-600 text-xl mb-2">
                Error loading FAQs
              </div>
              <p className="text-gray-600">{error.message}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="text-3xl">FAQ Management</CardTitle>
                <p className="text-gray-600 mt-2">
                  Manage frequently asked questions
                </p>
              </div>
              <Button onClick={() => setShowForm(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Add New FAQ
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Search and Table */}
        <Card>
          <CardContent className="p-6">
            <div className="relative max-w-md mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {isLoading ? (
              <TableSkeleton />
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Question</TableHead>
                      <TableHead>Answer</TableHead>
                      <TableHead className="w-[100px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredFaqs.map((faq) => (
                      <TableRow key={faq._id}>
                        <TableCell className="font-medium">
                          <div
                            className="max-w-md truncate"
                            title={faq.question}
                          >
                            {faq.question}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-lg truncate" title={faq.answer}>
                            {faq.answer}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEdit(faq)}
                              title="Edit FAQ"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(faq._id)}
                              disabled={deleteMutation.isPending}
                              title="Delete FAQ"
                            >
                              {deleteMutation.isPending ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <Trash2 className="w-4 h-4" />
                              )}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}

            {/* Empty state */}
            {!isLoading && filteredFaqs.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">❓</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No FAQs found
                </h3>
                <p className="text-gray-600 mb-6">
                  Get started by creating your first FAQ.
                </p>
                <Button onClick={() => setShowForm(true)}>Add First FAQ</Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Form Modal */}
      <FaqForm
        faq={editingFaq}
        onSubmit={editingFaq ? handleUpdate : handleCreate}
        onCancel={handleFormCancel}
        isLoading={
          editingFaq ? updateMutation.isPending : createMutation.isPending
        }
        open={showForm}
      />
    </div>
  );
};

export default FaqManagement;
