import Login from "./components/login";
import Profile from "./components/profile";
import UserContextProvider from "./context/UsercontextProvider";

function App() {
  return (
    <UserContextProvider>
      <h1 >Rahul Yadav</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  );
}

export default App;
