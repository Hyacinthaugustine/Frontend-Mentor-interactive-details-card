import type { CardHolderDetails } from "../types/cardTypes";

interface CardPreviewProps {
  card: CardHolderDetails;
}

const CardPreview = ({ card }: CardPreviewProps) => {
  return (
    <div className="col-span-4 relative h-full min-h-screen">
      <img
        src="/assets/images/bg-main-desktop.png"
        alt=""
        className="w-full h-full object-cover"
      />

      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 translate-x-[-20%] w-[380px] xl:w-[450px] flex flex-col gap-8 z-10">
        {/* FRONT CARD */}
        <div className="relative overflow-hidden rounded-xl shadow-2xl w-full">
          <img
            src="/assets/images/bg-card-front.png"
            alt=""
            className="w-full h-auto"
          />
          {/* Front Card Content */}
          <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
            <img
              src="/assets/images/card-logo.svg"
              alt=""
              className="w-12 h-auto"
            />
            <div>
              <p className="tracking-widest text-xl xl:text-2xl uppercase mb-4">
                {card.number || "0000 0000 0000 0000"}
              </p>
              <div className="flex justify-between uppercase text-xs tracking-wider opacity-80">
                <span>{card.name || "Jane Appleseed"}</span>
                <span>
                  {" "}
                  {card.month || "00"}/{card.year || "00"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BACK CARD: Shifted right slightly to match design */}
        <div className="relative overflow-hidden rounded-xl shadow-2xl w-full ml-12">
          <img
            src="/assets/images/bg-card-back.png"
            alt=""
            className="w-full h-auto"
          />
          {/* Back Card CVC Overlay */}
          <div className="absolute top-[44%] right-12 text-white text-sm font-bold">
            {card.cvcNumber || "000"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPreview;
