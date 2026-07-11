import type React from "react";
import type { CardHolderDetails } from "../types/cardTypes";
import { initialCardState } from "../types/initialType";

interface SuccessCardProps {
  setCard: React.Dispatch<React.SetStateAction<CardHolderDetails>>;
  setIsSubmitted: React.Dispatch<React.SetStateAction<boolean>>;
}

const SuccessCard = ({ setCard, setIsSubmitted }: SuccessCardProps) => {
  const handleContinue = () => {
    setCard(initialCardState);
    setIsSubmitted(false);
  };

  return (
    <div className="col-span-12 lg:col-span-5 md:col-span-4 md:col-start-8 lg:col-start-7 col-start-8 flex items-center md:p-0 px-6 pb-12 pt-20 lg:p-8">
      <div className="md:max-w-95 w-full  gap-6 flex flex-col items-center justify-center mx-auto">
        <img src="/assets/images/icon-complete.svg" alt="" />

        <div className="text-center flex flex-col gap-2">
          <h1 className="md:text-xl text-lg lg:text-2xl uppercase">
            Thank You
          </h1>
          <p className="text-gray-4"> We've added your card details</p>
        </div>

        <button
          onClick={handleContinue}
          className="w-full mt-3 bg-purple-950 text-white font-medium py-3 rounded-lg text-sm hover:bg-purple-900 transition-colors cursor-pointer active:scale-[0.99]"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default SuccessCard;
