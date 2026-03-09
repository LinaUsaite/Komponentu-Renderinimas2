import MainPage from "./pages/mainPage";
import Card from "./components/Card";
import Users from "./components/Users";
import ConditionalRendering from "./ConditionalRendering";

const user = {
  isLogedIn: true,
}


export default function App() {
  return (
  <>
  <div className="min-h-screen flex flex-col">
  <MainPage/>
  <Users/> 
  <Card user={user}>
    <h1>Card title</h1>
    <p>Lorem ipsum</p>
  </Card>
  <ConditionalRendering/>
 
  
  </div>
  </>
  );
}


