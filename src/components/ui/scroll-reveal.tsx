import React, { useEffect } from "react";
import ScrollReveal from "scrollreveal";

export default function Scrollreveal() {
 

  return (
    <div className="p-10 space-y-10">
      <h1 className="text-4xl font-bold reveal">Hello ScrollReveal</h1>
      <p className="text-lg reveal">This text fades in as you scroll.</p>
      <button className="px-4 py-2 bg-blue-500 text-white rounded reveal">
        Shiny Button
      </button>
    </div>
  );
}
