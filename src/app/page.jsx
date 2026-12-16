"use client";
import { useState } from "react";
import CreateYourAccount from "./BigComponents/CreateYourAccount";
import { PersonalDetails } from "./BigComponents/PersonalDetails";
import { ProfileImage } from "./BigComponents/ProfileImage";
import { AccountCreated } from "./BigComponents/AcccountCreated";

export default function Home() {
  const [step, setStep] = useState(1);
  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };
  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };
  const handleStartOver = () => {
    setStep(1);
  };
  return (
    <div className="flex justify-center items-center min-h-screen">
      {/* <CreateYourAccount />
      <PersonalDetails />
      <ProfileImage />
      <AccountCreated /> */}
      {step === 1 && (
        <CreateYourAccount handleNext={handleNext} handleBack={handleBack} />
      )}
      {step === 2 && (
        <PersonalDetails handleNext={handleNext} handleBack={handleBack} />
      )}
      {step === 3 && (
        <ProfileImage handleNext={handleNext} handleBack={handleBack} />
      )}
      {step === 4 && (
        <AccountCreated
          handleNext={handleNext}
          handleBack={handleBack}
          handleStartOver={handleStartOver}
        />
      )}
    </div>
  );
}
