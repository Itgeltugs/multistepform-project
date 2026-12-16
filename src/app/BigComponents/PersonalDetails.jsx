"use client";
import { Button } from "@/components/ui/button";
import { DatePickerSimple } from "../components.jsx/birthday";
import { InputGrid } from "../components.jsx/firstlastname";
import { SelectGender } from "../components.jsx/selsectinput";

export const PersonalDetails = ({ handleNext, handleBack }) => {
  return (
    <div className="border border-[#E4E1E6] rounded-[12px] p-[32] gap-[24] flex flex-col">
      <div>
        <h1>Personal details</h1>
        <p>Step 2 of 3 — Tell us a bit about yourself.</p>
      </div>
      <div>
        <p>Gender</p>
        <InputGrid />
      </div>
      <div>
        <p>Gender</p>
        <SelectGender />
      </div>
      <div className="flex justify-start">
        <DatePickerSimple />
      </div>
      <div className="flex justify-between">
        <Button onClick={handleBack}>Back</Button>
        <Button onClick={handleNext}>Continue</Button>
      </div>
    </div>
  );
};
