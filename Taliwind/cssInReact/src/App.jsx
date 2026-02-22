
import React from 'react'
import Navbar from './components/Navbar'
import LeftSection from './components/LeftSection'
import RightSection from './components/RightSection'
import Forms from './components/Froms'


const App = () => {
const cardData = [
  {
    "img": "https://randomuser.me/api/portraits/men/11.jpg",
    "title": "Software Developer",
    "content": "Experienced in building scalable web applications using modern JavaScript frameworks and REST APIs.",
    "status": "Very Satisfied"
  },
  {
    "img": "https://randomuser.me/api/portraits/women/12.jpg",
    "title": "Frontend Engineer",
    "content": "Focused on creating responsive and accessible user interfaces with React and Tailwind CSS.",
    "status": "Satisfied"
  },
  {
    "img": "https://randomuser.me/api/portraits/men/13.jpg",
    "title": "Backend Developer",
    "content": "Specialized in Node.js, Express, and database design for high-performance backend systems.",
    "status": "Satisfied"
  },
  {
    "img": "https://randomuser.me/api/portraits/women/14.jpg",
    "title": "Full Stack Developer",
    "content": "Handles both frontend and backend development with a strong understanding of system architecture.",
    "status": "Very Satisfied"
  },
  {
    "img": "https://randomuser.me/api/portraits/men/15.jpg",
    "title": "Mobile App Developer",
    "content": "Develops Android applications with a focus on performance, usability, and clean architecture.",
    "status": "Satisfied"
  },
  {
    "img": "https://randomuser.me/api/portraits/women/16.jpg",
    "title": "UI/UX Designer",
    "content": "Designs intuitive user experiences backed by user research and modern design principles.",
    "status": "Very Satisfied"
  },
  {
    "img": "https://randomuser.me/api/portraits/men/17.jpg",
    "title": "DevOps Engineer",
    "content": "Automates deployment pipelines and manages cloud infrastructure for reliable delivery.",
    "status": "Satisfied"
  },
  {
    "img": "https://randomuser.me/api/portraits/women/18.jpg",
    "title": "QA Engineer",
    "content": "Ensures software quality through manual and automated testing strategies.",
    "status": "Neutral"
  },
  {
    "img": "https://randomuser.me/api/portraits/men/19.jpg",
    "title": "Data Analyst",
    "content": "Analyzes data to extract actionable insights and support business decision-making.",
    "status": "Satisfied"
  },
  {
    "img": "https://randomuser.me/api/portraits/women/20.jpg",
    "title": "Project Manager",
    "content": "Manages project timelines, team coordination, and stakeholder communication effectively.",
    "status": "Very Satisfied"
  }
]


  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <Navbar />
      <div className="flex p-8 space-between justify-between gap-8">
        <LeftSection />
        <RightSection users={cardData}/>
      </div>
      <Forms />
    </div>
  )
}

export default App