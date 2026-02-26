import { useState, useEffect } from 'react';
import { Users, Briefcase, DollarSign, TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay } from 'date-fns';
import { api } from '../utils/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    total_students: 0,
    total_employees: 0,
    revenue: 0,
    profit: 0,
    students_present_percentage: 0,
    employees_present_percentage: 0,
    fee_collection_percentage: 0,
    total_fees: 0,
    collected_fees: 0,
    remaining_fees: 0
  });
  const [monthlyData, setMonthlyData] = useState([]);

  useEffect(() => {
    // Fetch dashboard statistics
    api.getDashboardStats().then(data => {
      setStats(data);
    }).catch(err => console.error('Error fetching stats:', err));

    // Fetch monthly statistics
    api.getMonthlyStats().then(data => {
      setMonthlyData(data);
    }).catch(err => console.error('Error fetching monthly stats:', err));
  }, []);

  const studentsData = [
    { value: 0, label: '0.1' },
    { value: 0, label: '0.2' },
    { value: 0, label: '0.3' },
    { value: 0, label: '0.4' },
    { value: 0, label: '0.5' },
    { value: 0, label: '0.6' },
    { value: 0, label: '0.7' },
    { value: 0, label: '0.8' },
    { value: 0, label: '0.9' },
    { value: 0, label: '1.0' },
  ];

  // Calendar data for February 2026
  const currentDate = new Date(2026, 1, 27); // February 27, 2026
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  const weekDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  // Generate calendar grid
  const firstDayOfMonth = getDay(monthStart);
  const calendarDays = Array(firstDayOfMonth).fill(null).concat(
    daysInMonth.map(day => format(day, 'd'))
  );

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Users className="h-8 w-8" />
            <button className="p-1 hover:bg-white/20 rounded">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>
          <h3 className="text-sm font-medium mb-1">Total Students</h3>
          <p className="text-3xl font-bold mb-2">{stats.total_students}</p>
          <p className="text-xs opacity-90">This Month</p>
        </div>

        <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Briefcase className="h-8 w-8" />
            <button className="p-1 hover:bg-white/20 rounded">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>
          <h3 className="text-sm font-medium mb-1">Total Employees</h3>
          <p className="text-3xl font-bold mb-2">{stats.total_employees}</p>
          <p className="text-xs opacity-90">This Month</p>
        </div>

        <div className="bg-gradient-to-br from-red-400 to-pink-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="h-8 w-8" />
            <button className="p-1 hover:bg-white/20 rounded">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>
          <h3 className="text-sm font-medium mb-1">Revenue</h3>
          <p className="text-3xl font-bold mb-2">{stats.revenue}</p>
          <p className="text-xs opacity-90">This Month</p>
          <div className="mt-2 text-xs">$ {stats.revenue}</div>
        </div>

        <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="h-8 w-8" />
            <button className="p-1 hover:bg-white/20 rounded">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>
          <h3 className="text-sm font-medium mb-1">Total Profit</h3>
          <p className="text-3xl font-bold mb-2">{stats.profit}</p>
          <p className="text-xs opacity-90">This Month</p>
          <div className="mt-2 text-xs">$ {stats.profit}</div>
        </div>
      </div>

      {/* Admin Dashboard Warning */}
      <div className="bg-pink-50 border border-pink-200 rounded-xl p-4 flex items-start space-x-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800 mb-1">Welcome to Admin Dashboard</h3>
          <p className="text-sm text-gray-600">
            Your Account is not Verified yet!<br />
            Please verify your email address. <a href="#" className="text-primary-600 hover:underline">Verify now!</a>
          </p>
        </div>
        <div className="flex-shrink-0">
          <img src="https://via.placeholder.com/100x80" alt="Dashboard" className="w-24" />
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <span className="text-2xl">×</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Statistics Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Statistics</h3>
            <div className="flex space-x-2">
              <button className="text-gray-400 hover:text-gray-600">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button className="text-gray-400 hover:text-gray-600">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="expense" stroke="#ff6b6b" name="Expense" />
              <Line type="monotone" dataKey="income" stroke="#4c6ef5" name="Income" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Estimated Fee */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Estimated Fee This Month</h3>
          <div className="text-center py-8">
            <div className="text-red-400 mb-2">
              <svg className="h-12 w-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-sm text-gray-500 mb-2">Estimation</p>
            <p className="text-3xl font-bold text-red-400">$ {stats.total_fees}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Collections</p>
              <p className="text-xl font-bold text-primary-500">$ {stats.collected_fees}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Remainings</p>
              <p className="text-xl font-bold text-red-400">$ {stats.remaining_fees}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Students Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Statistics</h3>
            <div className="flex space-x-2">
              <button className="text-gray-400 hover:text-gray-600">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button className="text-gray-400 hover:text-gray-600">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={studentsData}>
              <XAxis dataKey="label" />
              <YAxis />
              <Bar dataKey="value" fill="#4c6ef5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Present Students/Employees */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-800">Today Present Students</h3>
              <span className="text-2xl font-bold text-primary-500">{stats.students_present_percentage}%</span>
            </div>
            <p className="text-xs text-gray-500">Attendance tracking is active</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-800">Today Present Employees</h3>
              <span className="text-2xl font-bold text-primary-500">{stats.employees_present_percentage}%</span>
            </div>
            <p className="text-xs text-gray-500">Attendance tracking is active</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">This Month Fee Collection</h3>
            <p className="text-3xl font-bold text-primary-500">{stats.fee_collection_percentage}%</p>
          </div>
        </div>

        {/* Calendar and Other Widgets */}
        <div className="space-y-6">
          {/* Desktop Version */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl p-6 text-white">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-bold text-lg mb-1">Desktop Version</h3>
                <p className="text-xs opacity-90">
                  Download Desktop version of the eASIS Management System for better experience
                </p>
              </div>
              <img src="https://via.placeholder.com/80x80" alt="Desktop" className="w-16" />
            </div>
            <div className="flex space-x-2">
              <button className="bg-white/20 px-3 py-1 rounded text-xs hover:bg-white/30">
                Windows
              </button>
              <button className="bg-white/20 px-3 py-1 rounded text-xs hover:bg-white/30">
                Android
              </button>
            </div>
          </div>

          {/* Calendar */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-800">FEBRUARY , 2026</h3>
              <div className="flex space-x-2">
                <button className="text-gray-400 hover:text-gray-600">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button className="text-gray-400 hover:text-gray-600">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {weekDays.map(day => (
                <div key={day} className="text-center text-xs font-semibold text-gray-600 py-2">
                  {day}
                </div>
              ))}
              {calendarDays.map((day, index) => (
                <div
                  key={index}
                  className={`text-center text-sm py-2 rounded ${
                    day === '27'
                      ? 'bg-red-400 text-white font-bold'
                      : day
                      ? 'text-primary-600 hover:bg-gray-50 cursor-pointer'
                      : 'text-gray-300'
                  }`}
                >
                  {day || ''}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Today Absent Students</h3>
            <button className="text-gray-400 hover:text-gray-600">
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
          <div className="text-center py-8">
            <p className="text-red-400">Attendance Not Marked Yet !</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">Today Present Employees</h3>
            <button className="text-gray-400 hover:text-gray-600">
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
          <div className="text-center py-8">
            <p className="text-red-400">Attendance Not Marked Yet !</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">New Admissions</h3>
            <button className="text-gray-400 hover:text-gray-600">
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
          <div className="text-center py-8">
            <p className="text-gray-400">No New Admissions This Month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
