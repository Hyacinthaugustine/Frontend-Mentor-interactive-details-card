import Form from "./components/Form";
import { useState } from "react";
import CardPreview from "./components/CardPreview";
import SuccessCard from "./components/SuccessCard";
import { initialCardState } from "./types/initialType";

function App() {
  const [card, setCard] = useState(initialCardState);
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <div className="font-space-Grotesk bg-white w-full min-h-screen md:grid md:grid-cols-12 flex flex-col overflow-x-hidden gap-20 sm:gap-24 md:gap-0">
      <CardPreview card={card} />
      {isSubmitted ? (
        <SuccessCard setCard={setCard} setIsSubmitted={setIsSubmitted} />
      ) : (
        <Form card={card} setCard={setCard} setIsSubmitted={setIsSubmitted} />
      )}
    </div>
  );
}

export default App;
