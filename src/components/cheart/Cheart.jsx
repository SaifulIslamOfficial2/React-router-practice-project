
import { use } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";


function Cheart({marksPromisData}) {
    const marksDataRes = use(marksPromisData)
  const marksData = marksDataRes.data;

  const marksChartsData = marksData.map(studentData => {
    const student = {
      id: studentData.id,
      name: studentData.name,
      math: studentData.marks.math,
     english: studentData.marks.english,
      science: studentData.marks.science,
      bangla: studentData.marks.bangla,
    }
    const avg = (student.math + student.english + student.science + student.bangla) / 3
      student.avg = avg
    return student;
  })
  

  return (
    <div className=" container mx-auto mt-12">
     <BarChart width={1000} height={400}  margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
        data={marksChartsData}>
        <XAxis dataKey="name" />
          <YAxis/>
           <Bar dataKey="avg" fill="#8884d8" />
        <Bar dataKey="math" fill='red'  />
        <Bar dataKey="english" fill='green'  />
        <Bar dataKey="science" fill='blue'  />
        <Bar dataKey="bangla" fill='yellow'  />
     </BarChart>
    </div>
  )
}

export default Cheart
