// In-memory database for ASIS School Management System
import bcrypt from 'bcryptjs';

const db = {
  users: [],
  classes: [],
  subjects: [],
  students: [],
  employees: [],
  fees: [],
  attendance: [],
  timetable: [],
  homework: [],
  exams: [],
  exam_results: [],
  messages: [],
  certificates: [],
  accounts: [],
  settings: [
    { id: 1, setting_key: 'school_name', setting_value: 'ASIS School', updated_at: new Date().toISOString() },
    { id: 2, setting_key: 'school_email', setting_value: 'info@asis.com', updated_at: new Date().toISOString() },
    { id: 3, setting_key: 'school_phone', setting_value: '+1234567890', updated_at: new Date().toISOString() },
    { id: 4, setting_key: 'school_address', setting_value: '123 Education Street', updated_at: new Date().toISOString() }
  ]
};

// Helper functions
export const getNextId = (collection) => {
  const items = db[collection];
  if (items.length === 0) return 1;
  return Math.max(...items.map(item => item.id)) + 1;
};

export const findById = (collection, id) => {
  return db[collection].find(item => item.id === parseInt(id));
};

export const findAll = (collection) => {
  return [...db[collection]];
};

export const create = (collection, data) => {
  const id = getNextId(collection);
  const newItem = { id, ...data, created_at: new Date().toISOString() };
  db[collection].push(newItem);
  return newItem;
};

export const update = (collection, id, data) => {
  const index = db[collection].findIndex(item => item.id === parseInt(id));
  if (index === -1) return null;
  db[collection][index] = { ...db[collection][index], ...data };
  return db[collection][index];
};

export const remove = (collection, id) => {
  const index = db[collection].findIndex(item => item.id === parseInt(id));
  if (index === -1) return false;
  db[collection].splice(index, 1);
  return true;
};

export async function initializeDatabase() {
  // Create default users with hashed passwords
  if (db.users.length === 0) {
    const hashedSuperAdminPassword = await bcrypt.hash('superadmin123', 10);
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);
    
    db.users.push(
      { 
        id: 1, 
        username: 'superadmin', 
        password: hashedSuperAdminPassword, 
        role: 'superadmin', 
        email: 'superadmin@asis.com',
        full_name: 'Super Administrator',
        created_at: new Date().toISOString() 
      },
      { 
        id: 2, 
        username: 'admin', 
        password: hashedAdminPassword, 
        role: 'admin', 
        email: 'admin@asis.com',
        full_name: 'Administrator',
        created_at: new Date().toISOString() 
      }
    );
  }
  
  console.log('✅ Database initialized successfully');
  console.log('👤 Default users created:');
  console.log('   - superadmin / superadmin123');
  console.log('   - admin / admin123');
}

export default db;
