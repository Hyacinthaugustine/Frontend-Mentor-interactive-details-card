import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { formatCardHolderName } from "../utilis/formatCardHolderName";
import { formatCardNumber } from "../utilis/formatNumber";
import { formatMonth } from "../utilis/formatMonth";
import { formatYear } from "../utilis/FormarYear";
import { formatCVC } from "../utilis/formatCVC";
import Input from "./Input";
import {
  validateCardHolderName,
  validateCardNumber,
  validateMonth,
  validateYear,
  validateCvcNumber,
} from "../utilis/Validators";
import type { CardHolderDetails } from "../types/cardTypes";

interface FormProps {
  card: CardHolderDetails;
  setCard: React.Dispatch<React.SetStateAction<CardHolderDetails>>;
}

const Form = ({ card, setCard }: FormProps) => {
  const [errors, setErrors] = useState<
    Partial<Record<keyof CardHolderDetails, string>>
  >({});

  const handleChange =
    (field: keyof CardHolderDetails) => (e: ChangeEvent<HTMLInputElement>) => {
      let value = e.target.value;

      if (field === "name") {
        value = formatCardHolderName(value);
      } else if (field === "number") {
        value = formatCardNumber(value);
      } else if (field === "month") {
        value = formatMonth(value);
      } else if (field === "year") {
        value = formatYear(value);
      } else if (field === "cvcNumber") {
        value = formatCVC(value);
      }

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
  };

  return (
    <div className="col-span-5 col-start-7 flex items-center justify-center bg-white p-8">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[380px] flex flex-col gap-6"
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
