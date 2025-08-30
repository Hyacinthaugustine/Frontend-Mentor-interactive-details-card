function App() {
  return (
    <div className="font-space-Grotesk text-size bg-white w-full max-w-full min-h-dvh">
      <div className="flex items-center relative">
        <img
          src="/assets/images/bg-main-desktop.png"
          alt=""
          className="max-h-full max-w-full object-contain"
        />

        {/* center this both hor and vetally  */}
        <div className="absolute top-1/2 text-white left-1/2 w-[calc(100%-25%)] -translate-x-1/2 -translate-y-1/2  grid grid-cols-12 gap-8">
          <div className="col-span-6 relative">
            <img
              src="/assets/images/bg-card-front.png"
              alt=""
              className="shadow-xl"
            />
            <div className="absolute top-8 left-9">
              <img src="/assets/images/card-logo.svg" alt="" />
              <div className="mt-16">
                <p className="tracking-wide text-3xl">0000 0000 0000 0000</p>
              </div>
              <div className="flex mt-4 text-gray-2 justify-between items-center">
                <span className="uppercase">Jane Appleseed</span>
                <span className="">00/00</span>
              </div>
            </div>
          </div>

          <div className="col-start-2 col-span-6">
            <img
              src="/assets/images/bg-card-back.png"
              alt=""
              className="shadow-2xl"
            />
          </div>
        </div>

        <div className="bg-white"></div>
      </div>
    </div>
  );
}

export default App;
