import { useState, useEffect } from 'react';
import { Calendar, Save, AlertCircle } from 'lucide-react';
import { api } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';

interface AttendanceRecord {
  id: number;
  user_id: number;
  user_type: string;
  date: string;
  status: string;
  marked_by: number;
  notes: string;
}

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  roll_no: string;
  class_id: number;
}

interface Employee {
  id: number;
  first_name: string;
  last_name: string;
  role: string;
  department: string;
}

interface Class {
  id: number;
  name: string;
  section: string;
}

const Attendance = () => {
  const { isSuperAdmin } = useAuth();
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [userType, setUserType] = useState<'student' | 'employee'>('student');
  const [selectedClass, setSelectedClass] = useState('all');
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [attendanceData, setAttendanceData] = useState<{ [key: number]: string }>({});
  const [stats, setStats] = useState({
    total: 0,
    present: 0,
    absent: 0,
    late: 0,
    leave: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchAttendanceForDate();
  }, [selectedDate, userType]);

  useEffect(() => {
    calculateStats();
  }, [attendanceData, students, employees, userType, selectedClass]);

  const fetchData = async () => {
    try {
      const [studentsData, employeesData, classesData] = await Promise.all([
        api.getStudents(),
        api.getEmployees(),
        api.getClasses()
      ]);
      setStudents(studentsData);
      setEmployees(employeesData);
      setClasses(classesData);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load data. Please try again.');
    }
  };

  const fetchAttendanceForDate = async () => {
    try {
      const records: AttendanceRecord[] = await api.getAttendance();
      setAttendanceRecords(records);
      
      // Initialize attendance data from existing records for selected date
      const dateRecords = records.filter(
        r => r.date === selectedDate && r.user_type === userType
      );
      
      const dataMap: { [key: number]: string } = {};
      dateRecords.forEach(record => {
        dataMap[record.user_id] = record.status;
      });
      setAttendanceData(dataMap);
      setError('');
    } catch (error) {
      console.error('Error fetching attendance:', error);
      setError('Failed to load attendance records.');
    }
  };

  const calculateStats = () => {
    const users = userType === 'student' 
      ? (selectedClass === 'all' ? students : students.filter(s => s.class_id === parseInt(selectedClass)))
      : employees;
    
    const total = users.length;
    const present = Object.values(attendanceData).filter(s => s === 'present').length;
    const absent = Object.values(attendanceData).filter(s => s === 'absent').length;
    const late = Object.values(attendanceData).filter(s => s === 'late').length;
    const leave = Object.values(attendanceData).filter(s => s === 'leave').length;

    setStats({ total, present, absent, late, leave });
  };

  const handleAttendanceChange = (userId: number, status: string) => {
    setAttendanceData(prev => ({
      ...prev,
      [userId]: status
    }));
  };

  const handleSaveAttendance = async () => {
    try {
      setError('');
      setSuccess('');

      const users = userType === 'student'
        ? (selectedClass === 'all' ? students : students.filter(s => s.class_id === parseInt(selectedClass)))
        : employees;

      // Create attendance records for all users
      const promises = users.map(user => {
        const status = attendanceData[user.id] || 'absent';
        const existingRecord = attendanceRecords.find(
          r => r.user_id === user.id && r.user_type === userType && r.date === selectedDate
        );

        const payload = {
          user_id: user.id,
          user_type: userType,
          date: selectedDate,
          status: status,
          marked_by: 1, // Admin user ID
          notes: ''
        };

        if (existingRecord) {
          return api.updateAttendance(existingRecord.id, payload);
        } else {
          return api.createAttendance(payload);
        }
      });

      await Promise.all(promises);
      setSuccess('Attendance saved successfully!');
      fetchAttendanceForDate();
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error saving attendance:', error);
      setError('Failed to save attendance. Please try again.');
    }
  };

  const handleMarkAll = (status: string) => {
    const users = userType === 'student'
      ? (selectedClass === 'all' ? students : students.filter(s => s.class_id === parseInt(selectedClass)))
      : employees;
    
    const newData: { [key: number]: string } = {};
    users.forEach(user => {
      newData[user.id] = status;
    });
    setAttendanceData(newData);
  };

  const getClassName = (classId: number) => {
    const cls = classes.find(c => c.id === classId);
    return cls ? `${cls.name} ${cls.section}` : 'N/A';
  };

  const filteredStudents = selectedClass === 'all' 
    ? students 
    : students.filter(s => s.class_id === parseInt(selectedClass));

  const displayUsers = userType === 'student' ? filteredStudents : employees;

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError('')} className="text-red-700 hover:text-red-900">×</button>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex justify-between items-center">
          <span>{success}</span>
          <button onClick={() => setSuccess('')} className="text-green-700 hover:text-green-900">×</button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Attendance Management</h1>
        {isSuperAdmin && (
          <button 
            onClick={handleSaveAttendance}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition"
          >
            <Save className="h-5 w-5" />
            <span>Save Attendance</span>
          </button>
        )}
      </div>

      {!isSuperAdmin && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center space-x-3">
          <AlertCircle className="h-5 w-5 text-yellow-600" />
          <p className="text-sm text-yellow-800">You have view-only access. Only Superadmin can mark or save attendance.</p>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="text-sm text-gray-500 mb-1">Total</div>
          <div className="text-2xl font-bold text-gray-800">{stats.total}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="text-sm text-gray-500 mb-1">Present</div>
          <div className="text-2xl font-bold text-green-600">{stats.present}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="text-sm text-gray-500 mb-1">Absent</div>
          <div className="text-2xl font-bold text-red-600">{stats.absent}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="text-sm text-gray-500 mb-1">Late</div>
          <div className="text-2xl font-bold text-orange-600">{stats.late}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="text-sm text-gray-500 mb-1">Leave</div>
          <div className="text-2xl font-bold text-blue-600">{stats.leave}</div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
              <Calendar className="inline h-4 w-4 mr-1" />
              Date
            </label>
            <input
              id="date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label htmlFor="userType" className="block text-sm font-medium text-gray-700 mb-1">User Type</label>
            <select
              id="userType"
              value={userType}
              onChange={(e) => setUserType(e.target.value as 'student' | 'employee')}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="student">Students</option>
              <option value="employee">Employees</option>
            </select>
          </div>

          {userType === 'student' && (
            <div>
              <label htmlFor="class" className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select
                id="class"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Classes</option>
                {classes.map(cls => (
                  <option key={cls.id} value={cls.id}>{cls.name} {cls.section}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Quick Actions</label>
            <div className="flex space-x-2">
              <button
                onClick={() => handleMarkAll('present')}
                disabled={!isSuperAdmin}
                className={`px-3 py-2 text-white text-sm rounded-lg transition ${
                  isSuperAdmin 
                    ? 'bg-green-500 hover:bg-green-600' 
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                All Present
              </button>
              <button
                onClick={() => handleMarkAll('absent')}
                disabled={!isSuperAdmin}
                className={`px-3 py-2 text-white text-sm rounded-lg transition ${
                  isSuperAdmin 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-gray-300 cursor-not-allowed'
                }`}
              >
                All Absent
              </button>
            </div>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {userType === 'student' ? 'Roll No' : 'ID'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                {userType === 'student' ? (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                ) : (
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                )}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {displayUsers.length > 0 ? (
                displayUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {userType === 'student' ? (user as Student).roll_no : user.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {user.first_name} {user.last_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {userType === 'student' 
                        ? getClassName((user as Student).class_id)
                        : (user as Employee).role}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleAttendanceChange(user.id, 'present')}
                          disabled={!isSuperAdmin}
                          className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                            attendanceData[user.id] === 'present'
                              ? 'bg-green-500 text-white'
                              : isSuperAdmin 
                                ? 'bg-gray-100 text-gray-700 hover:bg-green-100'
                                : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => handleAttendanceChange(user.id, 'absent')}
                          disabled={!isSuperAdmin}
                          className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                            attendanceData[user.id] === 'absent'
                              ? 'bg-red-500 text-white'
                              : isSuperAdmin 
                                ? 'bg-gray-100 text-gray-700 hover:bg-red-100'
                                : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          Absent
                        </button>
                        <button
                          onClick={() => handleAttendanceChange(user.id, 'late')}
                          disabled={!isSuperAdmin}
                          className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                            attendanceData[user.id] === 'late'
                              ? 'bg-orange-500 text-white'
                              : isSuperAdmin 
                                ? 'bg-gray-100 text-gray-700 hover:bg-orange-100'
                                : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          Late
                        </button>
                        <button
                          onClick={() => handleAttendanceChange(user.id, 'leave')}
                          disabled={!isSuperAdmin}
                          className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                            attendanceData[user.id] === 'leave'
                              ? 'bg-blue-500 text-white'
                              : isSuperAdmin 
                                ? 'bg-gray-100 text-gray-700 hover:bg-blue-100'
                                : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                          }`}
                        >
                          Leave
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    No {userType === 'student' ? 'students' : 'employees'} found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
