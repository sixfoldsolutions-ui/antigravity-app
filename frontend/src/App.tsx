import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Welcome from './pages/Welcome';
// Import other pages as they are created
import Onboarding from './pages/Onboarding';
import Signup from './pages/Signup';
import GoalInput from './pages/GoalInput';
import Dashboard from './pages/Dashboard';
import ActiveCall from './pages/ActiveCall';
import Projects from './pages/Projects';
import Calendar from './pages/Calendar';

function App() {
    return (
        <UserProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<Welcome />} />
                    <Route path="/onboarding" element={<Onboarding />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/login" element={<Signup />} />
                    <Route path="/goal-input" element={<GoalInput />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/call" element={<ActiveCall />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/calendar" element={<Calendar />} />
                </Routes>
            </Router>
        </UserProvider>
    );
}

export default App;
