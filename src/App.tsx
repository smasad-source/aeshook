import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import GeneralSettings from './pages/GeneralSettings';
import Classes from './pages/Classes';
import Subjects from './pages/Subjects';
import Students from './pages/Students';
import Employees from './pages/Employees';
import Accounts from './pages/Accounts';
import Fees from './pages/Fees';
import Salary from './pages/Salary';
import Attendance from './pages/Attendance';
import Timetable from './pages/Timetable';
import Homework from './pages/Homework';
import BehaviourSkills from './pages/BehaviourSkills';
import OnlineStore from './pages/OnlineStore';
import Messaging from './pages/Messaging';
import SMSServices from './pages/SMSServices';
import LiveClass from './pages/LiveClass';
import QuestionPaper from './pages/QuestionPaper';
import Exams from './pages/Exams';
import ClassTests from './pages/ClassTests';
import Reports from './pages/Reports';
import Certificates from './pages/Certificates';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<Login />} />
        
        {/* Protected routes */}
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          
          {/* Pages that require superadmin for editing */}
          <Route path="general-settings" element={<ProtectedRoute requireSuperAdmin><GeneralSettings /></ProtectedRoute>} />
          <Route path="classes" element={<ProtectedRoute requireSuperAdmin><Classes /></ProtectedRoute>} />
          <Route path="subjects" element={<ProtectedRoute requireSuperAdmin><Subjects /></ProtectedRoute>} />
          <Route path="students" element={<ProtectedRoute requireSuperAdmin><Students /></ProtectedRoute>} />
          <Route path="employees" element={<ProtectedRoute requireSuperAdmin><Employees /></ProtectedRoute>} />
          <Route path="accounts" element={<ProtectedRoute requireSuperAdmin><Accounts /></ProtectedRoute>} />
          <Route path="fees" element={<ProtectedRoute requireSuperAdmin><Fees /></ProtectedRoute>} />
          <Route path="salary" element={<ProtectedRoute requireSuperAdmin><Salary /></ProtectedRoute>} />
          <Route path="attendance" element={<ProtectedRoute requireSuperAdmin><Attendance /></ProtectedRoute>} />
          <Route path="timetable" element={<ProtectedRoute requireSuperAdmin><Timetable /></ProtectedRoute>} />
          <Route path="homework" element={<ProtectedRoute requireSuperAdmin><Homework /></ProtectedRoute>} />
          <Route path="exams" element={<ProtectedRoute requireSuperAdmin><Exams /></ProtectedRoute>} />
          <Route path="certificates" element={<ProtectedRoute requireSuperAdmin><Certificates /></ProtectedRoute>} />
          
          {/* Pages accessible to all authenticated users */}
          <Route path="behaviour-skills" element={<BehaviourSkills />} />
          <Route path="online-store" element={<OnlineStore />} />
          <Route path="messaging" element={<Messaging />} />
          <Route path="sms-services" element={<SMSServices />} />
          <Route path="live-class" element={<LiveClass />} />
          <Route path="question-paper" element={<QuestionPaper />} />
          <Route path="class-tests" element={<ClassTests />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
