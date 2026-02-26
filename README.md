# ASIS School Management System

A comprehensive full-stack web-based school management system built for ASIS, featuring modern UI, complete CRUD functionality, and real-time data management for students, employees, classes, fees, attendance, and more.

## Features

### ✅ Dashboard (Fully Functional)
- Real-time statistics from backend API (Total Students, Employees, Revenue, Profit)
- Interactive charts for expense vs income tracking with actual data
- Student statistics visualization
- Calendar integration
- Live present/absent student and employee percentage tracking
- Fee collection monitoring with real-time calculation
- Monthly statistics updates

### ✅ Core Modules (Fully Functional with CRUD)

#### **Classes Management**
- Add, edit, delete classes and sections
- Assign capacity and class teachers
- Card-based display with class information
- Real-time updates

#### **Subjects Management**
- Complete subject management with CRUD operations
- Link subjects to classes
- Assign teachers to subjects
- Subject code and name management
- Table view with search and filter

#### **Students Management**
- Comprehensive student CRUD operations
- Advanced search and filtering by class
- Student profile management (personal info, guardian details, admission info)
- Roll number assignment
- Status tracking (active/inactive)
- Modal-based forms with validation

#### **Employees Management**
- Complete employee management system
- Department and role assignment
- Salary management
- Hire date tracking
- Search and filter by department
- Status tracking (active/inactive/on_leave)
- Form validation and error handling

#### **Fees Management**
- Fee record creation and tracking
- Student-wise fee assignment
- Multiple fee types (tuition, transport, library, sports, exam, activity)
- Payment status tracking (pending/paid/overdue)
- Payment method recording (cash, card, bank transfer, cheque)
- Due date management
- Real-time statistics (Total Collected, Total Pending, Total Receivable)
- Search and filter by status

#### **Attendance Management**
- Mark attendance for students and employees
- Date-based attendance tracking
- Class-wise attendance for students
- Quick actions (Mark All Present/Absent)
- Four status types (Present, Absent, Late, Leave)
- Real-time statistics dashboard
- Update existing attendance records
- Attendance history storage

### 📋 Additional Modules (UI Ready)
- **General Settings** - Configure school settings
- **Accounts** - Financial management
- **Salary** - Payroll management
- **Timetable** - Class schedule management
- **Homework** - Assignment tracking
- **Behaviour & Skills** - Student development tracking
- **Online Store & POS** - School store management
- **Messaging** - Internal communication system
- **SMS Services** - SMS notifications
- **Live Class** - Online class management
- **Question Paper** - Exam paper creation
- **Exams** - Examination management
- **Class Tests** - Test and quiz management
- **Reports** - Comprehensive reporting
- **Certificates** - Certificate generation

## Tech Stack

### Frontend
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite 5.4
- **Routing:** React Router v6
- **Styling:** Tailwind CSS 3.4
- **Charts:** Recharts 2.10
- **Icons:** Lucide React 0.344
- **Date Management:** date-fns 3.3

### Backend
- **Runtime:** Node.js with ES Modules
- **Framework:** Express.js 4.18
- **Database:** In-memory JavaScript (zero dependencies)
- **API:** RESTful architecture
- **CORS:** Enabled for cross-origin requests
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs

### Authentication & Authorization
- **JWT Token-based authentication** with 24-hour expiry
- **Role-based access control** (Superadmin vs Admin)
- **Secure password hashing** using bcrypt
- **Protected API routes** requiring authentication
- **Automatic token verification** on all requests
- **Session persistence** via localStorage

### API Features
- Generic CRUD router factory for code reusability
- 14+ API endpoints for all modules
- Aggregate statistics endpoints
- Error handling and validation
- Auto-incrementing IDs
- Timestamp management

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory
```bash
cd aeshook
```

2. Install frontend dependencies
```bash
npm install
```

3. Install backend dependencies
```bash
cd server
npm install
cd ..
```

### Running the Application

#### Option 1: Run both servers separately

**Terminal 1 - Backend Server:**
```bash
cd server
node server.js
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Frontend Server:**
```bash
npm run dev
```
Frontend will run on `http://localhost:3000` (or 3001 if 3000 is occupied)

#### Option 2: Run in background (Windows PowerShell)
```powershell
# Start backend in background
Start-Job -ScriptBlock { cd server; node server.js }

# Start frontend
npm run dev
```

### Authentication

The application includes a comprehensive authentication system with role-based access control.

#### Default User Accounts

**Superadmin Account (Full Access)**
- **Username:** `superadmin`
- **Password:** `superadmin123`
- **Permissions:** Can view, create, edit, and delete all records across all pages

**Admin Account (View Only)**
- **Username:** `admin`
- **Password:** `admin123`
- **Permissions:** Can only view data, cannot make any changes

#### Login Process

1. Navigate to `http://localhost:3001` in your browser
2. You will be automatically redirected to the login page
3. Enter credentials (use superadmin for full access)
4. Upon successful login, you'll be redirected to the Dashboard

#### Authentication Features

- **JWT Tokens:** Secure token-based authentication with 24-hour expiration
- **Auto-logout:** Automatically logs out users when the token expires
- **Protected Routes:** All pages require authentication to access
- **Role Verification:** Superadmin role required for editing/creating/deleting data
- **Session Persistence:** Login session persists across browser refreshes
- **Secure Passwords:** All passwords are hashed using bcrypt (salt rounds: 10)

#### Security Notes

- Never share your superadmin credentials
- JWT secret key should be moved to environment variables in production
- In-memory database resets on server restart (session data is lost)
- For production, use a persistent database (PostgreSQL, MongoDB)
- Implement password reset and change password features as needed

#### Access Control

| Feature | Superadmin | Admin |
|---------|-----------|-------|
| View Dashboard | ✅ Yes | ✅ Yes |
| View Students/Classes/Subjects | ✅ Yes | ✅ Yes |
| Add/Edit/Delete Data | ✅ Yes | ❌ No (Access Denied) |
| View Reports | ✅ Yes | ✅ Yes |
| System Settings | ✅ Yes | ❌ No |

## Project Structure

```
aeshook/
├── server/                      # Backend API
│   ├── database.js             # In-memory database with user auth
│   ├── server.js               # Express server setup with auth middleware
│   ├── middleware/
│   │   └── auth.js            # Auth middleware (JWT verification, role checks)
│   ├── routes/
│   │   ├── simple-router.js    # Generic CRUD router factory
│   │   ├── auth.js            # 🔐 Authentication endpoints
│   │   ├── dashboard.js        # Dashboard statistics
│   │   ├── classes.js          # Classes endpoints
│   │   ├── subjects.js         # Subjects endpoints
│   │   ├── students.js         # Students endpoints
│   │   ├── employees.js        # Employees endpoints
│   │   ├── fees.js            # Fees endpoints
│   │   ├── attendance.js       # Attendance endpoints
│   │   └── ... (other routes)
│   └── package.json
├── src/
│   ├── components/
│   │   ├── Layout.tsx          # Main layout wrapper
│   │   ├── Sidebar.tsx         # Navigation sidebar
│   │   ├── Header.tsx          # Top header with user info & logout
│   │   └── ProtectedRoute.tsx  # 🔐 Route protection wrapper
│   ├── contexts/
│   │   └── AuthContext.tsx     # 🔐 Authentication state management
│   ├── pages/
│   │   ├── Login.tsx           # 🔐 Login page
│   │   ├── Dashboard.tsx       # ✅ Real-time dashboard
│   │   ├── Classes.tsx         # ✅ Full CRUD (Superadmin only)
│   │   ├── Subjects.tsx        # ✅ Full CRUD (Superadmin only)
│   │   ├── Students.tsx        # ✅ Full CRUD (Superadmin only)
│   │   ├── Employees.tsx       # ✅ Full CRUD (Superadmin only)
│   │   ├── Fees.tsx            # ✅ Full CRUD (Superadmin only)
│   │   ├── Attendance.tsx      # ✅ Full CRUD (Superadmin only)
│   │   └── ... (other pages)
│   ├── utils/
│   │   └── api.ts              # API client with fetch methods
│   ├── App.tsx                 # Route definitions
│   ├── main.tsx                # App entry point
│   └── index.css               # Tailwind styles
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with username and password (returns JWT token)
- `GET /api/auth/verify` - Verify JWT token validity
- `POST /api/auth/logout` - Logout (client-side token removal)

**Note:** All endpoints below require authentication. Include JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/monthly-stats` - Get monthly statistics

### Classes
- `GET /api/classes` - Get all classes
- `POST /api/classes` - Create new class
- `PUT /api/classes/:id` - Update class
- `DELETE /api/classes/:id` - Delete class

### Subjects
- `GET /api/subjects` - Get all subjects
- `POST /api/subjects` - Create new subject
- `PUT /api/subjects/:id` - Update subject
- `DELETE /api/subjects/:id` - Delete subject

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Employees
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Fees
- `GET /api/fees` - Get all fee records
- `POST /api/fees` - Create new fee record
- `PUT /api/fees/:id` - Update fee record
- `DELETE /api/fees/:id` - Delete fee record

### Attendance
- `GET /api/attendance` - Get all attendance records
- `POST /api/attendance` - Create attendance record
- `PUT /api/attendance/:id` - Update attendance record
- `DELETE /api/attendance/:id` - Delete attendance record

*Similar endpoints exist for: homework, exams, timetable, messages, certificates, accounts, settings*

## Database Schema

### Users (Authentication)
```typescript
{
  id: number;
  username: string;
  password: string;        // Bcrypt hashed
  role: string;           // 'superadmin' | 'admin'
  created_at: string;
}
```

### Students
```typescript
{
  id: number;
  first_name: string;
  last_name: string;
  roll_no: string;
  class_id: number;
  date_of_birth: string;
  gender: string;
  email: string;
  phone: string;
  address: string;
  guardian_name: string;
  guardian_phone: string;
  admission_date: string;
  status: string; // 'active' | 'inactive'
  created_at: string;
}
```

### Employees
```typescript
{
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  salary: number;
  hire_date: string;
### Frontend
- `npm run dev` - Start Vite development server (with HMR)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `cd server && node server.js` - Start Express API server

## Development Tips

1. **Hot Module Replacement (HMR)** - Frontend changes reflect instantly without page reload
2. **In-Memory Database** - Data resets on server restart (add persistence if needed)
3. **API Base URL** - Configured in `src/utils/api.ts` (default: `http://localhost:5000/api`)
4. **CORS** - Already configured for local development
5. **TypeScript** - Full type safety across frontend
6. **ESLint** - Code quality checks enabled

## Testing the Application

### Test Data Entry Flow
1. Start both servers
2. Open browser to `http://localhost:3000` (or 3001)
3. Add 2-3 classes (e.g., "Grade 1 A", "Grade 2 B")
4. Add 2-3 subjects for each class
5. Add 5-10 students across different classes
6. Add 2-3 employees (teachers, admin)
7. Create fee records for students
8. Mark attendance for today
9. Check Dashboard to see all statistics populated
10. Test search, filter, edit, and delete functions

### Verification Checklist
- ✅ Dashboard shows real numbers
- ✅ Charts display monthly data
- ✅ Fee statistics calculate correctly
- ✅ Attendance percentages update live
- ✅ Forms validate required fields
- ✅ Error messages display properly
- ✅ Success messages appear after saving
- ✅ Search and filter work correctly
- ✅ Edit modal pre-fills data
- ✅ Delete confirmation works
- ✅ All CRUD operations persist until server restart

## Known Limitations

1. **Data Persistence** - In-memory database resets on server restart
   - *Solution:* Add SQLite or MongoDB for production
2. **File Uploads** - No image upload functionality
   - *Solution:* Add multer for file handling
3. **Pagination** - All records load at once
   - *Solution:* Implement server-side pagination for large datasets
4. **Real-time Sync** - No WebSocket support
   - *Solution:* Add Socket.IO for real-time updates across clients
5. **Production Security** - JWT secret key is hardcoded
   - *Solution:* Move to environment variables (.env file)

## Future Enhancements

### Phase 2 (Recommended Next Steps)
- [x] User authentication & authorization ✅ **COMPLETED**
- [x] Role-based access control (RBAC) ✅ **COMPLETED**
- [ ] Data persistence (SQLite/MongoDB)
- [ ] File upload for student/employee photos
- [ ] PDF report generation
- [ ] Email notifications
- [ ] Password reset functionality
- [ ] Change password feature
- [ ] Attendance reports & analytics
- [ ] Grade/marks management
- [ ] Parent portal
- [ ] Mobile responsive improvements

### Phase 3 (Advanced Features)
- [ ] Real-time notifications (WebSockets)
- [ ] Advanced analytics dashboard
- [ ] Bulk import/export (CSV, Excel)
- [ ] Multi-language support (i18n)
- [ ] Dark mode
- [ ] Mobile app (React Native)
- [ ] Integration with payment gateways
- [ ] SMS gateway integration
- [ ] Video conferencing integration
- [ ] Calendar sync (Google Calendar, Outlook)

## Troubleshooting

### Port Already in Use
```powershell
# Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use different port in server.js
const PORT = 5001;
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# For server
cd server
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Restart TypeScript server in VS Code
# Press Ctrl+Shift+P > "TypeScript: Restart TS Server"
```

### Vite HMR Not Working
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```nding' | 'paid' | 'overdue'
  payment_method: string | null;
  description: string;
  created_at: string;
}
```

### Attendance
```typescript
{
  id: number;
  user_id: number;
  user_type: string; // 'student' | 'employee'
  date: string;
  status: string; // 'present' | 'absent' | 'late' | 'leave'
  marked_by: number;
  notes: string;
  created_at: string;
}
```

## Features Implemented

### ✅ Form Validation
- Required field validation
- Email format validation
- Numeric field validation
- Date validation
- Custom error messages

### ✅ Error Handling
- API error catching
- User-friendly error messages
- Auto-dismissible success messages
- Network error handling

### ✅ Real-time Updates
- Dashboard statistics update on data changes
- Automatic recalculation of totals and percentages
- Live fee collection tracking
- Instant attendance statistics

### ✅ Search & Filter
- Student search by name or roll number
- Employee search by name, email, or role
- Fee search by student name or description
- Filter by class, department, status
- Filter attendance by date and user type

### ✅ User Experience
- Modal-based forms
- Responsive design
- Loading states
- Confirmation dialogs for destructive actions
- Quick action buttons
- Keyboard navigation support- Fill in class name, section, capacity
   - Optionally assign a class teacher
   - Save

2. **Add Subjects**
   - Navigate to Subjects page
   - Click "Add New Subject"
   - Enter subject name and code
   - Assign to a class
   - Save

3. **Add Students**
   - Navigate to Students page
   - Click "Add New Student"
   - Fill in all required information
   - Select class from dropdown
   - Add guardian information
   - Save

4. **Add Employees**
   - Navigate to Employees page
   - Click "Add New Employee"
   - Fill in personal and professional details
   - Select role and department
   - Enter salary information
   - Save

5. **Manage Fees**
   - Navigate to Fees page
   - Click "Add Fee Record"
   - Select student
   - Choose fee type
   - Set amount and due date
   - Mark as paid when payment received
   - View statistics update in real-time

6. **Mark Attendance**
   - Navigate to Attendance page
   - Select date
   - Choose Students or Employees
   - For students, optionally filter by class
   - Mark attendance for each person (Present/Absent/Late/Leave)
   - Use quick actions for bulk marking
   - Click "Save Attendance"
   - View live statistics

7. **View Dashboard**
   - Return to Dashboard
   - See all statistics update with real data
   - View charts populated with monthly data
   - Monitor attendance percentages
   - Track fee collection progress

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
aeshook/
├── src/
│   ├── components/
│   │   ├── Layout.tsx
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Students.tsx
│   │   ├── Employees.tsx
│   │   └── ... (other pages)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Color Scheme

- Primary Blue: `#0ea5e9`
- Purple: `#a855f7`
- Red/Pink: `#ff6b6b`
- Green: `#4caf50`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Coming Soon

- User authentication
- Role-based access control
- Real-time notifications
- Advanced reporting
- Mobile app integration
- Data export functionality
- Multi-language support

## License

Proprietary - ASIS School Management System

## Support

For support, contact ASIS administration.

---

Built with ❤️ for ASIS
