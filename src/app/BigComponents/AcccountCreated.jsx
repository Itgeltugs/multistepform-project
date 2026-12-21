"use client";

import { Button } from "@/components/ui/button";

export const AccountCreated = ({ handleStartOver, user }) => {
  return (
    <div className="border border-[#E4E1E6] rounded-[12px] p-[32] gap-[24] flex flex-col">
      <div className="flex justify-center">
        <img src="./Background.png" alt="" className="w-[48] h-[48]" />
      </div>
      <div>
        <h1>Account created</h1>
        <p>Your registration is complete. All three steps have been saved.</p>
      </div>
      <div className="bg-gray-100 rounded-[6px]">
        <div className="border-b flex justify-between border-[#E4E1E6] p-[8]">
          <p>Account</p>
          {user.email}
        </div>
        <div className="border-b flex justify-between border-[#E4E1E6] p-[8]">
          <p>Personal details</p>
          {user.username}
        </div>
        <div className="border-b border-[#E4E1E6] flex justify-between p-[8]">
          <p>Profile image</p>
          <p className="text-[#15803D]">Uploaded</p>
        </div>
      </div>
      <div className="flex justify-between">
        <Button onClick={handleStartOver}>Start over</Button>
        <Button>Go to dashboard</Button>
      </div>
    </div>
  );
};
