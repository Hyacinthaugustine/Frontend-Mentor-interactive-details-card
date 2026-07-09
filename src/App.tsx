import Form from "./Form";

function App() {
  return (
    // MASTER SCREEN CONTAINER
    <div className="font-space-Grotesk bg-white w-full min-h-screen grid grid-cols-12">
      {/* ========================================================
          LEFT COLUMN: TAKES UP 4 COLUMNS (The Dark Background Area)
          ======================================================== */}
      <div className="col-span-4 relative h-full min-h-screen">
        {/* Background image filling the entire left section */}
        <img
          src="/assets/images/bg-main-desktop.png"
          alt=""
          className="w-full h-full object-cover"
        />

        {/* CARDS OVERLAY CONTAINER: Pops out slightly into the white area */}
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
                <p className="tracking-widest text-xl xl:text-2xl mb-4">
                  0000 0000 0000 0000
                </p>
                <div className="flex justify-between uppercase text-xs tracking-wider opacity-80">
                  <span>Jane Appleseed</span>
                  <span>00/00</span>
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
              000
            </div>
          </div>
        </div>
      </div>

      <Form />
    </div>
  );
}

export default App;
