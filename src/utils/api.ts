const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

// Helper function for fetch with auth
const authFetch = (url: string, options: RequestInit = {}) => {
  return fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers
    }
  }).then(async (r) => {
    if (r.status === 401) {
      // Unauthorized - redirect to login
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      window.location.href = '/login';
      throw new Error('Unauthorized');
    }
    if (!r.ok) {
      const error = await r.json();
      throw new Error(error.error || 'Request failed');
    }
    return r.json();
  });
};

export const api = {
  // Dashboard
  getDashboardStats: () => authFetch(`${API_BASE_URL}/dashboard/stats`),
  getMonthlyStats: () => authFetch(`${API_BASE_URL}/dashboard/monthly-stats`),

  // Classes
  getClasses: () => authFetch(`${API_BASE_URL}/classes`),
  getClass: (id: number) => authFetch(`${API_BASE_URL}/classes/${id}`),
  createClass: (data: any) => authFetch(`${API_BASE_URL}/classes`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  updateClass: (id: number, data: any) => authFetch(`${API_BASE_URL}/classes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  deleteClass: (id: number) => authFetch(`${API_BASE_URL}/classes/${id}`, { method: 'DELETE' }),

  // Subjects
  getSubjects: () => authFetch(`${API_BASE_URL}/subjects`),
  createSubject: (data: any) => authFetch(`${API_BASE_URL}/subjects`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  updateSubject: (id: number, data: any) => authFetch(`${API_BASE_URL}/subjects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  deleteSubject: (id: number) => authFetch(`${API_BASE_URL}/subjects/${id}`, { method: 'DELETE' }),

  // Students
  getStudents: () => authFetch(`${API_BASE_URL}/students`),
  getStudent: (id: number) => authFetch(`${API_BASE_URL}/students/${id}`),
  createStudent: (data: any) => authFetch(`${API_BASE_URL}/students`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  updateStudent: (id: number, data: any) => authFetch(`${API_BASE_URL}/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  deleteStudent: (id: number) => authFetch(`${API_BASE_URL}/students/${id}`, { method: 'DELETE' }),

  // Employees
  getEmployees: () => authFetch(`${API_BASE_URL}/employees`),
  createEmployee: (data: any) => authFetch(`${API_BASE_URL}/employees`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  updateEmployee: (id: number, data: any) => authFetch(`${API_BASE_URL}/employees/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  deleteEmployee: (id: number) => authFetch(`${API_BASE_URL}/employees/${id}`, { method: 'DELETE' }),

  // Fees
  getFees: () => authFetch(`${API_BASE_URL}/fees`),
  createFee: (data: any) => authFetch(`${API_BASE_URL}/fees`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  updateFee: (id: number, data: any) => authFetch(`${API_BASE_URL}/fees/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  deleteFee: (id: number) => authFetch(`${API_BASE_URL}/fees/${id}`, { method: 'DELETE' }),

  // Attendance
  getAttendance: () => authFetch(`${API_BASE_URL}/attendance`),
  createAttendance: (data: any) => authFetch(`${API_BASE_URL}/attendance`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  updateAttendance: (id: number, data: any) => authFetch(`${API_BASE_URL}/attendance/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  deleteAttendance: (id: number) => authFetch(`${API_BASE_URL}/attendance/${id}`, { method: 'DELETE' }),

  // Generic methods for other collections
  getAll: (collection: string) => authFetch(`${API_BASE_URL}/${collection}`),
  create: (collection: string, data: any) => authFetch(`${API_BASE_URL}/${collection}`, {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  update: (collection: string, id: number, data: any) => authFetch(`${API_BASE_URL}/${collection}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  delete: (collection: string, id: number) => authFetch(`${API_BASE_URL}/${collection}/${id}`, {
    method: 'DELETE'
  }),
};
