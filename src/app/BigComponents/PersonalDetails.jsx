"use client";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  firstName: z.string().min(2, "First name оруулна уу"),
  lastName: z.string().min(2, "Last name оруулна уу"),
  gender: z.string().min(1, "Gender сонгоно уу"),
  birthday: z
    .string()
    .min(1, "Birthday сонгоно уу")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Төрсөн өдрөө зөв оруулна уу"),
});

export const PersonalDetails = ({ handleNext, handleBack }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      gender: "",
      birthday: "",
    },
  });
  const onSubmit = (data) => {
    console.log(data);
    const testt = data;
    handleNext(testt);
  };
  return (
    <div className="border border-[#E4E1E6] rounded-[12px] p-[32] gap-[24] flex flex-col">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <h1>Personal details</h1>
          <p>Step 2 of 3 — Tell us a bit about yourself.</p>
        </div>
        <div className="flex gap-5">
          <div>
            <p>First Name</p>
            <Input placeholder="first" {...register("firstName")} />
            <p className="text-red-500">{errors.firstName?.message}</p>
          </div>
          <div>
            <p>Last Name</p>
            <Input placeholder="last" {...register("lastName")} />
            <p className="text-red-500">{errors.lastName?.message}</p>
          </div>
        </div>
        <div>
          <p>Gender</p>
          <select
            className="border rounded-md p-2 w-full"
            {...register("gender")}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <p className="text-red-500">{errors.gender?.message}</p>
        </div>
        <div className="flex flex-col">
          <p>Birthday</p>
          <Input type="date" {...register("birthday")} />
          <p className="text-red-500">{errors.birthday?.message}</p>
        </div>
        <div className="flex justify-between">
          <Button type="button" onClick={handleBack}>
            Back
          </Button>
          <Button type="submit">Continue</Button>
        </div>
      </form>
    </div>
  );
};
