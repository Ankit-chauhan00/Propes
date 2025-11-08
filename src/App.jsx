import React from 'react'
import Card from './components/Card'

const App = () => {
const students = [
  {
    name: "Ankit Chauhan",
    email: "ankit.chauhan@example.com",
    dob: "2002-05-14",
    course: "B.Tech Computer Science",
    college: "Indian Institute of Technology, Delhi"
  },
  {
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    dob: "2001-11-22",
    course: "B.Sc Physics",
    college: "Delhi University"
  },
  {
    name: "Rohit Mehta",
    email: "rohit.mehta@example.com",
    dob: "2000-09-30",
    course: "B.Com",
    college: "Christ University"
  },
  {
    name: "Sneha Patel",
    email: "sneha.patel@example.com",
    dob: "2003-02-10",
    course: "B.Tech Information Technology",
    college: "VIT University"
  },
  {
    name: "Arjun Reddy",
    email: "arjun.reddy@example.com",
    dob: "2002-07-05",
    course: "B.E Mechanical Engineering",
    college: "BITS Pilani"
  },
  {
    name: "Neha Verma",
    email: "neha.verma@example.com",
    dob: "2001-12-17",
    course: "BBA",
    college: "Symbiosis International University"
  },
  {
    name: "Karan Singh",
    email: "karan.singh@example.com",
    dob: "2002-08-29",
    course: "B.Tech Civil Engineering",
    college: "NIT Trichy"
  },
  {
    name: "Ishita Das",
    email: "ishita.das@example.com",
    dob: "2003-03-25",
    course: "B.A. Psychology",
    college: "Lady Shri Ram College for Women"
  },
  {
    name: "Rahul Nair",
    email: "rahul.nair@example.com",
    dob: "2001-06-10",
    course: "B.Sc Computer Science",
    college: "Amrita University"
  },
  {
    name: "Tanya Kapoor",
    email: "tanya.kapoor@example.com",
    dob: "2002-09-02",
    course: "B.Des Graphic Design",
    college: "National Institute of Design"
  }
];

  return (
    <div className='app-parent'>
   {students.map(function(element){
    return(
      <Card studentdata = {element} />
    )
   })}
    </div>
  )
}

export default App