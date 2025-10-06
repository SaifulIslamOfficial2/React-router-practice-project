import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootMain from "./root2/RootMain";
import Home from "./components/home/Home";
import Banner from "./components/banner/Banner";
import Cheart from "./components/cheart/Cheart";
import Aboute from "./components/aboute/Aboute";
import HeroSection from "./components/hero/HeroSection";
import { Suspense } from "react";
import User from "./components/user/User";
import User2 from "./components/user2/User2";
// import  axios  from 'axios';
import UserDetails from "./userDetails/UserDetails";

const jsonData = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json()
);

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootMain,
    children: [
      { index: true, Component: Home },
      { path: "Banner", Component: Banner },
      { path: "About", Component: Aboute },
      { path: "HeroSection", Component: HeroSection },
      {
        path: "User",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: User,
      },
      {
        path: "User2",
        element: (
          <Suspense
            fallback={
              <div className="flex justify-center mt-48 items-center h-full">
                <span className="loading loading-dots loading-xl"></span>
              </div>
            }
          >
            <User2 jsonDataobj={jsonData}></User2>
          </Suspense>
        ),
      },
      {
        path: "users/:id",
        loader: ({params})=> fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`),
        Component: UserDetails,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}

    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
