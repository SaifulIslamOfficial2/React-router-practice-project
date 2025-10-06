import { Suspense } from "react";
import NavBar from "./components/navbar/NavBar";
import Cheart from "./components/cheart/Cheart";
import  axios  from 'axios';



const marksPromisData = axios.get('marksData.json')
function App() {
 
  return (
    <>
   
   <Suspense fallback={ <div className="flex justify-center mt-48 items-center h-full">
            <span className="loading loading-dots loading-xl">
              
            </span>
          </div>}>
    <Cheart marksPromisData={marksPromisData} />
   </Suspense>
    </>
  )
}

export default App
