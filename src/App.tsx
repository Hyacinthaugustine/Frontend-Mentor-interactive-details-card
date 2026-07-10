import Form from "./components/Form";
import { useState } from "react";
import CardPreview from "./components/CardPreview";
import type { CardHolderDetails } from "./types/cardTypes";
// import SuccessCard from "./types/SuccessCard";

function App() {
  const [card, setCard] = useState<CardHolderDetails>({
    name: "",
    number: "",
    month: "",
    year: "",
    cvcNumber: "",
  });

  return (
    <div className="font-space-Grotesk bg-white w-full min-h-screen grid grid-cols-12">
      <CardPreview card={card} />
      <Form card={card} setCard={setCard} />

      {/* <SuccessCard /> */}
    </div>
  );
}

export default App;
