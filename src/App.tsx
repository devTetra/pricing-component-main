import { FaToggleOn } from "react-icons/fa";
import pricing from "./pricing.json";
import { useState } from "react";

function App() {
  const [toggle, setToggle] = useState<boolean>(true);
  const { annually, monthly } = pricing;

  const selection = toggle ? monthly : annually;

  const handleToggle = () => {
    setToggle(!toggle);
  };

  return (
    <>
      <main className="font-montserrat background flex w-screen flex-col items-center gap-6 bg-blue-50 px-14 py-10 lg:h-screen">
        <div className="flex flex-col items-center gap-4 text-gray-500">
          <h1 className="text-3xl font-bold">Our Pricing</h1>
          <div className="flex items-center gap-4 text-xs font-bold">
            <h2>Anually</h2>
            <button
              type="button"
              className="text-purple hover:text-lilac cursor-pointer"
              onClick={handleToggle}
            >
              <FaToggleOn size={50} className={toggle ? "" : "rotate-180"} />
            </button>
            <h2>Monthly</h2>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-0">
          {selection?.map((category, id) => (
            <div key={id} className="cards second-card group">
              <h2 className="text-sm">{category.name}</h2>
              <p className="flex items-center justify-center gap-1 border-b border-gray-300 px-16 py-6 pt-2 text-3xl lg:px-8">
                $ <span className="text-5xl">{category.price}</span>
              </p>
              <p className="details">{category.storage} Storage</p>
              <p className="details">{category.users} Users Allowed</p>
              <p className="details">Send up to {category.sending} GB</p>
              <button type="button" className="cta-btns">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

export default App;
