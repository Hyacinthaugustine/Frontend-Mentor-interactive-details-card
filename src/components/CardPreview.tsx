import type { CardHolderDetails } from "../types/cardTypes";

interface CardPreviewProps {
  card: CardHolderDetails;
}

const CardPreview = ({ card }: CardPreviewProps) => {
  const displayName = card.name || "Jane Appleseed";
  const displayNumber = card.number || "0000 0000 0000 0000";
  const displayExpiry = `${card.month || "00"}/${card.year || "00"}`;
  const displayCvc = `     ${card.cvcNumber || "000"}`;
  return (
    <div className="col-span-12 md:col-span-4 relative h-full md:min-h-screen">
      <img
        src="/assets/images/bg-main-desktop.png"
        alt=""
        className="w-full hidden md:block md:h-full object-cover  "
      />
      <img
        src="/assets/images/bg-main-mobile.png"
        alt=""
        className="w-full block md:hidden h-[50%]! md:h-full object-cover  "
      />

      <div className="absolute top-0 left-0 md:top-1/2 md:left-1/2 md:-translate-y-1/2 md:translate-x-[-20%] md:w-77.5 lg:w-95 xl:w-112.5 flex md:flex-col flex-col-reverse gap-8 z-10 py-8  px-4  md:px-0">
        <div className="relative overflow-hidden rounded-md md:rounded-lg lg:rounded-xl shadow-lg md:shadow-2xl w-full -mt-24  md:mt-0 z-10 md:z-0">
          <img
            src="/assets/images/bg-card-front.png"
            alt=""
            className="md:w-full w-full h-auto"
          />
          <div className="absolute inset-0 p-6  flex flex-col justify-between text-white">
            <img
              src="/assets/images/card-logo.svg"
              alt=""
              className="w-12 h-auto"
            />
            <div>
              <p className="tracking-widest text-lg lg:text-xl xl:text-2xl uppercase md:mb-4 mb-2">
                <span>{displayNumber}</span>
              </p>
              <div className="flex justify-between uppercase text-xs  tracking-wider opacity-80">
                {displayName}
                <span>{displayExpiry}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl shadow-2xl w-full md:ml-12 ml-8">
          <img
            src="/assets/images/bg-card-back.png"
            alt=""
            className="w-full h-auto"
          />
          <div className="absolute top-[44%] right-12 text-white text-xs md:text-sm font-bold">
            {displayCvc}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPreview;
