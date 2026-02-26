import express from 'express';
import cors from 'cors';
import db, { initializeDatabase } from './database.js';

// Import auth middleware
import { authenticateToken, requireSuperAdmin } from './middleware/auth.js';

// Import routes
import authRouter from './routes/auth.js';
import classesRouter from './routes/classes.js';
import subjectsRouter from './routes/subjects.js';
import studentsRouter from './routes/students.js';
import employeesRouter from './routes/employees.js';
import feesRouter from './routes/fees.js';
import attendanceRouter from './routes/attendance.js';
import timetableRouter from './routes/timetable.js';
import homeworkRouter from './routes/homework.js';
import examsRouter from './routes/exams.js';
import messagesRouter from './routes/messages.js';
import certificatesRouter from './routes/certificates.js';
import accountsRouter from './routes/accounts.js';
import settingsRouter from './routes/settings.js';
import dashboardRouter from './routes/dashboard.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize database
initializeDatabase();

// Public routes (no authentication required)
app.use('/api/auth', authRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'ASIS Server is running' });
});

// Protected routes (authentication required, superadmin can edit)
app.use('/api/classes', authenticateToken, requireSuperAdmin, classesRouter);
app.use('/api/subjects', authenticateToken, requireSuperAdmin, subjectsRouter);
app.use('/api/students', authenticateToken, requireSuperAdmin, studentsRouter);
app.use('/api/employees', authenticateToken, requireSuperAdmin, employeesRouter);
app.use('/api/fees', authenticateToken, requireSuperAdmin, feesRouter);
app.use('/api/attendance', authenticateToken, requireSuperAdmin, attendanceRouter);
app.use('/api/timetable', authenticateToken, requireSuperAdmin, timetableRouter);
app.use('/api/homework', authenticateToken, requireSuperAdmin, homeworkRouter);
app.use('/api/exams', authenticateToken, requireSuperAdmin, examsRouter);
app.use('/api/messages', authenticateToken, messagesRouter);
app.use('/api/certificates', authenticateToken, requireSuperAdmin, certificatesRouter);
app.use('/api/accounts', authenticateToken, requireSuperAdmin, accountsRouter);
app.use('/api/settings', authenticateToken, requireSuperAdmin, settingsRouter);
app.use('/api/dashboard', authenticateToken, dashboardRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Initialize database and start server
async function startServer() {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`🚀 ASIS Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
