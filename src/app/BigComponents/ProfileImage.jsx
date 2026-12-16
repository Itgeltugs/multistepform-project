"use client";

import { Button } from "@/components/ui/button";
import { EmptyOutline } from "../components.jsx/uploadfile";

export const ProfileImage = ({ handleNext, handleBack }) => {
  return (
    <div className="border border-[#E4E1E6] rounded-[12px] p-[32] gap-[24] flex flex-col">
      <div>
        <h1>Profile image</h1>
        <p>Step 3 of 3 — Upload a photo to personalize your profile.</p>
      </div>
      <div>
        <EmptyOutline />
      </div>
      <div className="flex justify-between">
        <Button onClick={handleBack}>Back</Button>
        <Button onClick={handleNext}>Complete registration</Button>
      </div>
    </div>
  );
};
