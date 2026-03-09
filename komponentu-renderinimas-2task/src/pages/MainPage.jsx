import Header from "../components/Header"
import Main from "../components/main"
import Footer from "../components/Footer"

const data = {
    title: "Prerequisite to get started React.js:",
    skills: ["JavaScript", "CSS", "HTML"],
    avatar: "https://png.pngtree.com/png-vector/20191101/ourmid/pngtree-cartoon-color-simple-male-avatar-png-image_1934459.jpg",
    name: "Homer Simpson"
}

const fnTest = () => {
  console.log("test test")
}

export default function MainPage() {
  return (
  <>
  <div className="min-h-screen flex flex-col">
  <Header/> 
  <Main data={data} isAdmin={true} fnTest={fnTest}/>
  <Footer/>
  </div>
  </>
  )
}
