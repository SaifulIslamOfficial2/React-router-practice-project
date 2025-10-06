import { Outlet } from "react-router-dom";
import Footer from "./../components/footer/Footer";
import NavBar from "./../components/navbar/NavBar";
import { createContext, useState } from "react";

export const LavelContext = createContext(0);

function RootMain() {
  const [maney, setMoney] = useState(0);

  return (
    <div>
      <NavBar />
      <LavelContext.Provider value={[maney, setMoney]}>
        <Outlet />
      </LavelContext.Provider>
      <Footer />
    </div>
  );
}

export default RootMain;
