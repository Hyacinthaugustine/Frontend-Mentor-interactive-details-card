import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Input from "./Input";

// Changed types from number to string to preserve leading zeros and formatting
interface CardHolderDetails {
  name: string;
  number: string;
  month: string;
  year: string;
  cvcNumber: string;
}

const Form = () => {
  // Initialize state matching the data contract
  const [formData, setFormData] = useState<CardHolderDetails>({
    name: "",
    number: "",
    month: "",
    year: "",
    cvcNumber: "",
  });

  // Simple state tracking for inline text errors
  const [errors, setErrors] = useState<
    Partial<Record<keyof CardHolderDetails, string>>
  >({});

  // Unified change handler with field-specific validation and input filtering
  const handleChange =
    (field: keyof CardHolderDetails) => (e: ChangeEvent<HTMLInputElement>) => {
      let value = e.target.value;

      // Field-specific input filtering
      if (field === "name") {
        // Only allow letters and spaces
        value = value.replace(/[^a-zA-Z\s]/g, "");
      } else if (field === "number") {
        // Only allow numbers and spaces
        value = value.replace(/[^0-9\s]/g, "");
      } else if (field === "month") {
        // Only allow numbers, max 2 digits
        value = value.replace(/[^0-9]/g, "").slice(0, 2);
      } else if (field === "year") {
        // Only allow numbers, max 4 digits
        value = value.replace(/[^0-9]/g, "").slice(0, 4);
      } else if (field === "cvcNumber") {
        // Only allow numbers, max 3 digits
        value = value.replace(/[^0-9]/g, "").slice(0, 3);
      }

      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));

      // Clear field-specific error as the user begins typing again
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: "" }));
      }
    };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Comprehensive validation with format requirements
    const newErrors: Partial<Record<keyof CardHolderDetails, string>> = {};

    // Cardholder name validation - must not be blank and only letters/spaces
    if (!formData.name) {
      newErrors.name = "Can't be blank";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
      newErrors.name = "Wrong format, letters only";
    }

    // Card number validation - must not be blank
    if (!formData.number) {
      newErrors.number = "Can't be blank";
    } else if (!/^\d+$/.test(formData.number.replace(/\s/g, ""))) {
      newErrors.number = "Wrong format, numbers only";
    }

    // Month validation - must be exactly 2 digits
    if (!formData.month) {
      newErrors.month = "Can't be blank";
    } else if (formData.month.length !== 2) {
      newErrors.month = "Must be 2 digits";
    } else if (!/^\d{2}$/.test(formData.month)) {
      newErrors.month = "Wrong format";
    }

    // Year validation - must be exactly 4 digits
    if (!formData.year) {
      newErrors.year = "Can't be blank";
    } else if (formData.year.length !== 4) {
      newErrors.year = "Must be 4 digits";
    } else if (!/^\d{4}$/.test(formData.year)) {
      newErrors.year = "Wrong format";
    }

    // CVC validation - must be exactly 3 digits
    if (!formData.cvcNumber) {
      newErrors.cvcNumber = "Can't be blank";
    } else if (formData.cvcNumber.length !== 3) {
      newErrors.cvcNumber = "Must be 3 digits";
    } else if (!/^\d{3}$/.test(formData.cvcNumber)) {
      newErrors.cvcNumber = "Wrong format";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log("Form Submitted Successfully:", formData);
  };

  return (
    <div className="col-span-5 col-start-7 flex items-center justify-center bg-white p-8">
      {/* Changed inner container to an HTML <form> element for semantic submission */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[380px] flex flex-col gap-6"
      >
        <Input
          id="card-name"
          labelText="Cardholder Name"
          placeholder="e.g. Jane Appleseed"
          value={formData.name}
          onChange={handleChange("name")}
          error={errors.name}
        />

        <Input
          id="card-number"
          labelText="Card Number"
          placeholder="e.g. 1234 5678 9123 0000"
          value={formData.number}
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
                value={formData.month}
                onChange={handleChange("month")}
                error={errors.month}
                className="w-full"
              />
              <Input
                id="exp-year"
                labelText=""
                placeholder="YY"
                value={formData.year}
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
            value={formData.cvcNumber}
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
