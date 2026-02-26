import express from 'express';
import db from '../database.js';

const router = express.Router();

// Get dashboard statistics
router.get('/stats', (req, res) => {
  try {
    // Total students
    const totalStudents = db.students.filter(s => s.status === 'active').length;
    
    // Total employees
    const totalEmployees = db.employees.filter(e => e.status === 'active').length;
    
    // Revenue (total fees collected this month)
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
    const revenue = db.fees
      .filter(f => f.payment_date && f.payment_date.startsWith(currentMonth))
      .reduce((sum, f) => sum + (f.paid_amount || 0), 0);
    
    // Profit (income - expense this month)
    const income = db.accounts
      .filter(a => a.transaction_type === 'income' && a.transaction_date && a.transaction_date.startsWith(currentMonth))
      .reduce((sum, a) => sum + (a.amount || 0), 0);
    
    const expense = db.accounts
      .filter(a => a.transaction_type === 'expense' && a.transaction_date && a.transaction_date.startsWith(currentMonth))
      .reduce((sum, a) => sum + (a.amount || 0), 0);
    
    // Today's attendance
    const today = new Date().toISOString().split('T')[0];
    const studentsPresent = db.attendance
      .filter(a => a.date === today && a.student_id && a.status === 'present')
      .length;
    
    const employeesPresent = db.attendance
      .filter(a => a.date === today && a.employee_id && a.status === 'present')
      .length;
    
    // Fee collection stats
    const totalFees = db.fees.reduce((sum, f) => sum + (f.amount || 0), 0);
    const collectedFees = db.fees.reduce((sum, f) => sum + (f.paid_amount || 0), 0);
    
    res.json({
      total_students: totalStudents,
      total_employees: totalEmployees,
      revenue: revenue,
      profit: income - expense,
      students_present_today: studentsPresent,
      employees_present_today: employeesPresent,
      total_students_count: totalStudents,
      total_employees_count: totalEmployees,
      students_present_percentage: totalStudents > 0 
        ? ((studentsPresent / totalStudents) * 100).toFixed(1) 
        : 0,
      employees_present_percentage: totalEmployees > 0 
        ? ((employeesPresent / totalEmployees) * 100).toFixed(1) 
        : 0,
      total_fees: totalFees,
      collected_fees: collectedFees,
      remaining_fees: totalFees - collectedFees,
      fee_collection_percentage: totalFees > 0 
        ? ((collectedFees / totalFees) * 100).toFixed(1) 
        : 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get monthly statistics for charts
router.get('/monthly-stats', (req, res) => {
  try {
    const months = [];
    const currentDate = new Date();
    
    // Get last 6 months data
    for (let i = 5; i >= 0; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      const monthStr = date.toISOString().slice(0, 7);
      
      const income = db.accounts
        .filter(a => a.transaction_type === 'income' && a.transaction_date && a.transaction_date.startsWith(monthStr))
        .reduce((sum, a) => sum + (a.amount || 0), 0);
      
      const expense = db.accounts
        .filter(a => a.transaction_type === 'expense' && a.transaction_date && a.transaction_date.startsWith(monthStr))
        .reduce((sum, a) => sum + (a.amount || 0), 0);
      
      months.push({
        month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        income: income,
        expense: expense
      });
    }
    
    res.json(months);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
