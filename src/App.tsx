import { useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Messenger from "./pages/Messenger";
import Calendar from "./pages/Calendar";
import Profile from "./pages/Profile";
import InfoPortal from "./pages/InfoPortal";
import Employees from "./pages/Employees";
import EmployeeProfile from "./pages/EmployeeProfile";
import Vacations from "./pages/Vacations";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

type AuthPage = "signin" | "signup";
type AppPage =
  | "dashboard"
  | "projects"
  | "messenger"
  | "calendar"
  | "profile"
  | "info-portal"
  | "employees"
  | "employee-profile"
  | "vacations";

type PageType = AuthPage | AppPage;

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Set to false for auth flow
  const [currentPage, setCurrentPage] = useState<PageType>(
    isAuthenticated ? "dashboard" : "signin",
  );
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>("");

  const handleSelectEmployee = (employeeId: string) => {
    setSelectedEmployeeId(employeeId);
    setCurrentPage("employee-profile");
  };

  const handleBackFromEmployeeProfile = () => {
    setCurrentPage("employees");
  };

  const handleSignInComplete = () => {
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
  };

  const handleSignUpComplete = () => {
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
  };

  // Auth Pages (shown when not authenticated)
  if (!isAuthenticated) {
    return (
      <>
        {currentPage === "signin" && (
          <SignIn
            onSignInComplete={handleSignInComplete}
            onNavigateToSignup={() => setCurrentPage("signup")}
          />
        )}
        {currentPage === "signup" && (
          <SignUp onSignupComplete={handleSignUpComplete} />
        )}
      </>
    );
  }

  // Main App (shown when authenticated)
  return (
    <Layout onNavigate={setCurrentPage} currentPage={currentPage as AppPage}>
      {currentPage === "dashboard" && <Dashboard />}
      {currentPage === "projects" && <Projects />}
      {currentPage === "messenger" && <Messenger />}
      {currentPage === "calendar" && <Calendar />}
      {currentPage === "profile" && <Profile />}
      {currentPage === "info-portal" && <InfoPortal />}
      {currentPage === "vacations" && <Vacations />}
      {currentPage === "employees" && (
        <Employees onSelectEmployee={handleSelectEmployee} />
      )}
      {currentPage === "employee-profile" && (
        <EmployeeProfile
          employeeId={selectedEmployeeId}
          onBack={handleBackFromEmployeeProfile}
        />
      )}
    </Layout>
  );
}

export default App;
