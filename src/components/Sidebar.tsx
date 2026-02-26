import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Settings,
  Users,
  BookOpen,
  GraduationCap,
  Briefcase,
  Wallet,
  DollarSign,
  Calendar,
  ClipboardList,
  Home,
  Target,
  ShoppingCart,
  MessageSquare,
  Smartphone,
  Video,
  FileText,
  ClipboardCheck,
  BarChart,
  Award,
  Menu,
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'General Settings', icon: Settings, path: '/general-settings' },
    { name: 'Classes', icon: Users, path: '/classes' },
    { name: 'Subjects', icon: BookOpen, path: '/subjects' },
    { name: 'Students', icon: GraduationCap, path: '/students' },
    { name: 'Employees', icon: Briefcase, path: '/employees' },
    { name: 'Accounts', icon: Wallet, path: '/accounts' },
    { name: 'Fees', icon: DollarSign, path: '/fees' },
    { name: 'Salary', icon: DollarSign, path: '/salary' },
    { name: 'Attendance', icon: Calendar, path: '/attendance' },
    { name: 'Timetable', icon: ClipboardList, path: '/timetable' },
    { name: 'Homework', icon: Home, path: '/homework' },
    { name: 'Behaviour & Skills', icon: Target, path: '/behaviour-skills' },
    { name: 'Online Store & POS', icon: ShoppingCart, path: '/online-store' },
    { name: 'Messaging', icon: MessageSquare, path: '/messaging' },
    { name: 'SMS Services', icon: Smartphone, path: '/sms-services' },
    { name: 'Live Class', icon: Video, path: '/live-class' },
    { name: 'Question Paper', icon: FileText, path: '/question-paper' },
    { name: 'Exams', icon: ClipboardCheck, path: '/exams' },
    { name: 'Class tests', icon: ClipboardCheck, path: '/class-tests' },
    { name: 'Reports', icon: BarChart, path: '/reports' },
    { name: 'Certificates', icon: Award, path: '/certificates' },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">ASIS</h1>
            <p className="text-xs text-gray-500">School Management</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-2">
        <button
          type="button"
          title="Toggle sidebar menu"
          aria-label="Toggle sidebar menu"
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle sidebar menu</span>
        </button>
      </div>

      <nav className="px-4 py-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 mb-1 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            <span className="text-sm font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-6 mt-4">
        <div className="bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl p-6 text-white">
          <h3 className="font-bold text-lg mb-2">Need More Advanced ?</h3>
          <p className="text-sm text-white/90 mb-4">
            eASIS Management system is a complete education management ERP with all of advanced features
          </p>
          <button type="button" className="bg-white text-primary-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
            Try Now!
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
