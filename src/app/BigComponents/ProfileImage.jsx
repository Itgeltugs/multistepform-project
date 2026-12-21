"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const formSchema = z.object({
  image: z.any().refine((files) => files?.length > 0, "Зургаа оруулна уу!"),
});
export const ProfileImage = ({ handleNext, handleBack }) => {
  const [imageUrl, setImageUrl] = useState("");

  const handleImage = (event) => {
    const file = event.target.files[0];
    if (!file) return null;
    const url = URL.createObjectURL(file);
    setImageUrl(url);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    const testtt = data;
    handleNext(testtt);
  };

  return (
    <div className="border border-[#E4E1E6] rounded-[12px] p-[32] gap-[24] flex flex-col">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <h1>Profile image</h1>
          <p>Step 3 of 3 — Upload a photo to personalize your profile.</p>
        </div>
        <div className="flex flex-col items-center">
          {imageUrl && (
            <img
              src={imageUrl}
              alt="Profile"
              className="w-[120] h-[120] object-cover"
            />
          )}
          <input
            type="file"
            accept="image/*"
            {...register("image", {
              onChange: handleImage,
            })}
          />
          <p className="text-red-500">{errors.image?.message}</p>
        </div>
        <div className="flex justify-between">
          <Button type="button" onClick={handleBack}>
            Back
          </Button>
          <Button type="submit">Complete registration</Button>
        </div>
      </form>
    </div>
  );
};
