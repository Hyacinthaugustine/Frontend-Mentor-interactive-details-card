import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import Input from "./Input";
import {
  validateCardHolderName,
  validateCardNumber,
  validateMonth,
  validateYear,
  validateCvcNumber,
} from "../utilis/Validators";
import type { CardHolderDetails } from "../types/cardTypes";
import {
  formatCardHolderName,
  formatCardNumber,
  formatCVC,
  formatMonth,
  formatYear,
} from "../utilis/Formaters";

interface FormProps {
  card: CardHolderDetails;
  setCard: React.Dispatch<React.SetStateAction<CardHolderDetails>>;
  setIsSubmitted: React.Dispatch<React.SetStateAction<boolean>>;
}

const Form = ({ card, setCard, setIsSubmitted }: FormProps) => {
  const [errors, setErrors] = useState<
    Partial<Record<keyof CardHolderDetails, string>>
  >({});

  const handleChange =
    (field: keyof CardHolderDetails) => (e: ChangeEvent<HTMLInputElement>) => {
      let value = e.target.value;

      const formatters = {
        name: formatCardHolderName,
        number: formatCardNumber,
        month: formatMonth,
        year: formatYear,
        cvcNumber: formatCVC,
      };
      value = formatters[field](value);

      setCard((prev) => ({
        ...prev,
        [field]: value,
      }));

      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: "" }));
      }
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<Record<keyof CardHolderDetails, string>> = {};

    const nameError = validateCardHolderName(card.name);
    if (nameError) {
      newErrors.name = nameError;
    }

    const numberError = validateCardNumber(card.number);
    if (numberError) {
      newErrors.number = numberError;
    }

    const monthError = validateMonth(card.month);
    if (monthError) {
      newErrors.month = monthError;
    }

    const yearError = validateYear(card.year);
    if (yearError) {
      newErrors.year = yearError;
    }

    const cvcError = validateCvcNumber(card.cvcNumber);
    if (cvcError) {
      newErrors.cvcNumber = cvcError;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("Form Submitted Successfully:", card);
    setIsSubmitted(true);
  };

  return (
    <div className="col-span-12 lg:col-span-5 md:col-span-4 md:col-start-8 lg:col-start-7 flex items-center justify-center md:p-0 px-6 pb-12 pt-16 lg:p-8">
      <form
        onSubmit={handleSubmit}
        className="w-full md:max-w-77.5 lg:max-w-95 flex flex-col gap-6"
      >
        <Input
          id="card-name"
          labelText="Cardholder Name"
          placeholder="e.g. Jane Appleseed"
          value={card.name}
          onChange={handleChange("name")}
          error={errors.name}
        />

        <Input
          id="card-number"
          labelText="Card Number"
          placeholder="e.g. 1234 5678 9123 0000"
          value={card.number}
          onChange={handleChange("number")}
          error={errors.number}
        />

        {/* Dynamic bottom layout split grouping the sub-inputs */}
        <div className="grid grid-cols-2 gap-4 items-center">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-purple-950 mb-1.5 block">
              Exp. Date (MM/YY)
            </label>
            <div className="flex gap-2 items-center">
              <Input
                id="exp-month"
                labelText="" // Label text omitted since parent tracks header layout
                placeholder="MM"
                value={card.month}
                onChange={handleChange("month")}
                error={errors.month}
                className="w-full"
              />
              <Input
                id="exp-year"
                labelText=""
                placeholder="YY"
                value={card.year}
                onChange={handleChange("year")}
                error={errors.year}
                className="w-full"
              />
            </div>
          </div>

          <Input
            id="card-cvc"
            labelText="CVC"
            placeholder="e.g. 123"
            value={card.cvcNumber}
            onChange={handleChange("cvcNumber")}
            error={errors.cvcNumber}
          />
        </div>

        {/* Interactive primary active confirm action button */}
        <button
          type="submit"
          className="w-full mt-3 bg-purple-950 text-white font-medium py-3 rounded-lg text-sm hover:bg-purple-900 transition-colors cursor-pointer active:scale-[0.99]"
        >
          Confirm
        </button>
      </form>
    </div>
  );
};

export default Form;
