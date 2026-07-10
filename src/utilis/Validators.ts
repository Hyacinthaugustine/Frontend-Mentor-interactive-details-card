export const validateCardHolderName = (name: string) => {
  if (!name) {
    return "Can't be blank";
  }
  if (!/^[a-zA-Z\s]+$/.test(name)) {
    return "Wrong format, letters only";
  }

  return "";
};

export const validateCardNumber = (number: string) => {
  if (!number) {
    return "Can't be blank";
  }
  if (!/^\d+$/.test(number.replace(/\s/g, ""))) {
    return "Wrong format, numbers only";
  }

  return "";
};

export const validateMonth = (month: string) => {
  if (!month) {
    return "Can't be blank";
  }

  if (month.length !== 2) {
    return "Must be 2 digits";
  }

  if (!/^\d{2}$/.test(month)) {
    return "Wrong format";
  }

  return "";
};

export const validateYear = (year: string) => {
  if (!year) {
    return "Can't be blank";
  }
  if (year.length !== 2) {
    return "Must be 2 digits";
  }
  if (!/^\d{2}$/.test(year)) {
    return "Wrong format";
  }

  return "";
};

export const validateCvcNumber = (cvcNumber: string) => {
  if (!cvcNumber) {
    return "Can't be blank";
  } else if (cvcNumber.length !== 3) {
    return "Must be 3 digits";
  }
  if (!/^\d{3}$/.test(cvcNumber)) {
    return "Wrong format";
  }

  return "";
};
