// App.js
import UserProfileCard from "./components/UserProfileCard";
import "./App.css";

function App() {
  const userData = {
    profileImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    name: "Thejaswi",
    role: "Frontend Developer",
    bio: "Passionate about building clean and responsive web applications using React.",
  };

  return (
    <div className="app">
      <UserProfileCard user={userData} />
    </div>
  );
}

export default App;