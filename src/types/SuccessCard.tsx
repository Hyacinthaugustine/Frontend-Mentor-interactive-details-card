const SuccessCard = () => {
  return (
    <div className="col-span-4 col-start-8 bg-amber-300">
      <div className="max-w-[380px]  gap-8 flex flex-col items-center justify-center">
        <img src="/assets/images/icon-complete.svg" alt="" />

        <div className="text-center flex flex-col gap-2">
          <h1 className="text-2xl uppercase">Thank You</h1>
          <p className="text-gray-4"> We've added your card details</p>
        </div>

        <button className="w-full mt-3 bg-purple-950 text-white font-medium py-3 rounded-lg text-sm hover:bg-purple-900 transition-colors cursor-pointer active:scale-[0.99]">
          Continue
        </button>
      </div>
    </div>
  );
};

export default SuccessCard;
