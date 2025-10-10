"use client";
import { z } from "zod";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";

const contactFormSchema = z.object({
  firstName: z.string().min(1, "first name can not be empty"),
  lastName: z.string().min(1, "last name can not be empty"),
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, "Invalid international phone number"),
  email: z.string().email(),
  description: z.string().optional(),
  contactMethod: z.enum(["phone", "email", "whatsapp"], {
    required_error: "please select a contact method",
  }),
  itemType: z.string().optional(),
  item: z.string().optional(),
});

type Contactformtype = z.infer<typeof contactFormSchema>;

export default function Contactform({
  itemType,
  propertyId,
  machineryId,
}: {
  itemType?: string;
  propertyId?: string;
  machineryId?: string;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Contactformtype>({ resolver: zodResolver(contactFormSchema) });

  //const queryClient = useQueryClient();

  const postBooking = async (data: Contactformtype) => {
    const response = await axiosInstance.post("/bookings/create", data, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.data;
  };

  const mutation = useMutation({
    mutationFn: postBooking,
    onSuccess: () => {
      //queryClient.invalidateQueries(["bookings"]);
      toast.success("Booking created successfully!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message);
    },
  });

  const onSubmit: SubmitHandler<Contactformtype> = async (data) => {
    data.itemType = itemType ?? "Machinery";
    if(propertyId){
      data.item = propertyId;
    } 
    if(machineryId){
      data.item = machineryId;
    }
    await mutation.mutateAsync(data);
    //mutation.mutate(data);
    reset();
  };

  return (
    <div className="flex flex-col text-black mt-5 border p-5 sm:py-8 sm:px-20 rounded-xl mb-5 shadow-xl w-3/4 sm:w-3/4 justify-self-center">
      <h2 className="font-bold">Contact us</h2>
      <h4 className="justify-self-center justify-center mb-3 font-light mt-3">
        We'd love to hear from you, send us a message!
      </h4>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col justify-center  gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4">
            <div>
              <input
                className="border w-full  focus:outline-none focus:border-orange-500 transition-colors duration-200 ease-in-out
                     rounded-lg px-3 py-2 text-xs"
                {...register("firstName")}
                placeholder="first name"
                type="text"
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs">
                  {errors.firstName.message}
                </p>
              )}
            </div>
            <div>
              <input
                className="border w-full  rounded-lg px-3 py-3 text-xs
                    focus:outline-none focus:border-orange-500 transition-colors duration-200 ease-in-out"
                {...register("lastName")}
                placeholder="last name"
                type="text"
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4">
            <div>
              <input
                className="border w-full  rounded-lg px-3 py-3 text-xs
                    focus:outline-none focus:border-orange-500 transition-colors duration-200 ease-in-out"
                {...register("phone")}
                placeholder="+251---------"
                type="tel"
              />
              {errors.phone && (
                <p className="text-red-500 text-xs">{errors.phone.message}</p>
              )}
            </div>
            <div>
              <input
                className="border w-full rounded-lg px-3 py-3 text-xs
                    focus:outline-none focus:border-orange-500 transition-colors duration-200 ease-in-out"
                {...register("email")}
                placeholder="email"
                type="email"
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email.message}</p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4 ">
            <div className="sm:col-span-2">
              <textarea
                rows={5}
                className="w-full border  rounded-lg px-3 py-2 text-xs resize-none
      focus:outline-none focus:border-orange-500 transition-colors duration-200 ease-in-out"
                placeholder="message..."
                {...register("description")}
              />
              {errors.description && (
                <p className="text-red-500 text-xs">
                  {errors.description.message}
                </p>
              )}
            </div>
          </div>
          <h5 className="text-xs">Prefered contact method</h5>

          <div className="flex gap-4">
            <label className="text-xs">
              <input
                value="phone"
                type="radio"
                {...register("contactMethod")}
                className="accent-orange-500"
              />
              phone
            </label>
            <label className="text-xs">
              <input
                value="email"
                type="radio"
                {...register("contactMethod")}
                className="accent-orange-500"
              />
              email
            </label>
            <label className="text-xs">
              <input
                value="whatsapp"
                type="radio"
                {...register("contactMethod")}
                className="accent-orange-500"
              />
              whatsapp
            </label>
            {errors.contactMethod && (
              <p className="text-red-500 text-xs">
                {errors.contactMethod.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="border text-white bg-yellow-500 shadow-sm rounded-full px-3 py-2 text-sm hover:text-white cursor-pointer"
            disabled={isSubmitting}
          >
            {isSubmitting ? "loading..." : "submit"}
          </button>
        </div>
      </form>
    </div>
  );
}
