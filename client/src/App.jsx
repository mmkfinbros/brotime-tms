import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Plus, 
  PlusCircle,
  Trash2, 
  CheckCircle, 
  AlertCircle, 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Settings, 
  User, 
  FileText, 
  Eye, 
  EyeOff,
  X,
  MessageSquare,
  Copy,
  ChevronDown,
  ChevronRight as ChevronRightIcon,
  Download,
  HelpCircle,
  Users,
  Briefcase,
  Layers,
  CheckSquare,
  Grid,
  CheckCircle2,
  BarChart2,
  Building,
  UserPlus,
  Search,
  Bell,
  ArrowUp,
  AlertTriangle,
  Mail,
  Lock,
  LogOut,
  UploadCloud,
  Filter,
  Paperclip,
  Check,
  XCircle,
  Globe,
  FileSpreadsheet,
  Sliders,
  TrendingUp,
  MoreVertical,
  Send,
  Key,
  ArrowLeft,
  Sun,
  Moon,
  RotateCcw,
  Edit3
} from 'lucide-react';

function getMonday(d) {
  d = new Date(d);
  var day = d.getDay(),
      diff = d.getDate() - day + (day == 0 ? -6:1);
  return new Date(d.setDate(diff)).toISOString().split('T')[0];
}

function addDays(dateStr, days) {
  const date = new Date(dateStr + 'T00:00:00');
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

function formatDateLabel(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${days[date.getDay() === 0 ? 6 : date.getDay() - 1]}, ${months[date.getMonth()]} ${date.getDate()}`;
}

function formatWeekRange(mondayStr) {
  const mon = new Date(mondayStr + 'T00:00:00');
  const sun = new Date(addDays(mondayStr, 6) + 'T00:00:00');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[mon.getMonth()]} ${mon.getDate()} - ${months[sun.getMonth()]}, ${sun.getFullYear()}`;
}

// BroTime Stylized "B" Logo Mark Component
function BrotimeLogoMark({ className = "w-8 h-8" }) {
  return (
    <div className={`${className} bg-gradient-to-br from-[#26c9cb] via-[#06c56d] to-[#124949] text-[#042425] rounded-xl flex items-center justify-center font-extrabold shadow-lg border border-[#26c9cb]/30 relative overflow-hidden group select-none`}>
      <span className="font-heading text-xl tracking-tighter italic font-black text-[#042425] translate-y-[-1px]">B</span>
    </div>
  );
}

function App() {
  // Theme state: 'dark' | 'light' (Default Light)
  const [themeMode, setThemeMode] = useState('light');

  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'reset'
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Reset Password form state
  const [currentAutoPass, setCurrentAutoPass] = useState('');
  const [newPasswordVal, setNewPasswordVal] = useState('');
  const [confirmPasswordVal, setConfirmPasswordVal] = useState('');

  // Application State
  const [currentUser, setCurrentUser] = useState('admin');
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([
    { id: 'engineering', name: 'Engineering', lead_manager: 'System Admin' },
    { id: 'design', name: 'Design', lead_manager: 'System Admin' },
    { id: 'marketing', name: 'Marketing', lead_manager: 'System Admin' },
    { id: 'sales', name: 'Sales', lead_manager: 'System Admin' },
    { id: 'accounts', name: 'Accounts', lead_manager: 'System Admin' },
    { id: 'tech', name: 'Tech Infrastructure', lead_manager: 'System Admin' }
  ]);
  const [projects, setProjects] = useState([
    { id: 'phoenix', name: 'Project Phoenix (UI Architecture)' },
    { id: 'portal', name: 'Acme Corp Portal (API Integration)' },
    { id: 'internal', name: 'Internal Admin Sync' }
  ]);
  const [allTimesheets, setAllTimesheets] = useState([]);
  
  const [activePanel, setActivePanel] = useState('dashboard');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Quick Entry Log State
  const [showQuickEntryModal, setShowQuickEntryModal] = useState(false);
  const [logProject, setLogProject] = useState('phoenix');
  const [logDescription, setLogDescription] = useState('');
  const [logHoursVal, setLogHoursVal] = useState('3.5');
  const [logFile, setLogFile] = useState(null);

  // Revise & Resubmit Timesheet Modal State
  const [showReviseModal, setShowReviseModal] = useState(false);
  const [selectedReviseTimesheet, setSelectedReviseTimesheet] = useState(null);
  const [reviseHoursVal, setReviseHoursVal] = useState('8.0');
  const [reviseDescriptionVal, setReviseDescriptionVal] = useState('');

  // Form states - Add New User
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserDept, setNewUserDept] = useState('engineering');
  const [newUserRole, setNewUserRole] = useState('Standard');
  const [lastCreatedUserTempPass, setLastCreatedUserTempPass] = useState(null);

  // Form states - New Department
  const [newDeptName, setNewDeptName] = useState('');
  const [newDeptLead, setNewDeptLead] = useState('');

  // Organization Management Active Roster Tab: 'users' | 'departments'
  const [orgTab, setOrgTab] = useState('users');

  // Clean User Roster - System Admin initial
  const [userRoster, setUserRoster] = useState([
    { id: 'admin', initials: 'SA', name: 'System Admin', email: 'admin@company.com', department: 'Engineering', role: 'manager', status: 'ACTIVE', requires_password_change: 0 }
  ]);

  const [weekMonday, setWeekMonday] = useState(getMonday(new Date()));
  const [weeklyRows, setWeeklyRows] = useState([
    { project_id: 'phoenix', tag: 'DEV', description: 'System Architecture', hours: [0, 0, 0, 0, 0, 0, 0] }
  ]);

  // Clean Approvals Pending List
  const [pendingList, setPendingList] = useState([]);
  const [selectedPendingId, setSelectedPendingId] = useState(null);
  const [approvalFeedback, setApprovalFeedback] = useState('');

  // Clean Team Roster
  const [teamRoster, setTeamRoster] = useState([]);

  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [empRes, deptRes, projRes, tsRes] = await Promise.all([
        fetch('/api/employees').then(res => res.json()),
        fetch('/api/departments').then(res => res.json()),
        fetch('/api/projects').then(res => res.json()),
        fetch('/api/timesheets').then(res => res.json())
      ]);

      if (deptRes && deptRes.length > 0) setDepartments(deptRes);
      if (projRes && projRes.length > 0) setProjects(projRes);

      const empHoursMap = {};
      if (tsRes && tsRes.length > 0) {
        setAllTimesheets(tsRes);
        tsRes.forEach(t => {
          const totalH = t.total_hours || 0;
          if (t.employee_id) empHoursMap[t.employee_id] = (empHoursMap[t.employee_id] || 0) + totalH;
          if (t.employee_name) empHoursMap[t.employee_name.toLowerCase()] = (empHoursMap[t.employee_name.toLowerCase()] || 0) + totalH;
        });

        const pendingItems = tsRes.filter(t => t.status === 'pending').map(t => ({
          id: t.id,
          employee_id: t.employee_id,
          name: t.employee_name,
          title: 'Employee',
          department: t.department_name || 'Engineering',
          department_id: t.department_id || 'engineering',
          dates: t.date,
          total_hours: t.total_hours || 0,
          target_hours: 40.0,
          badges: (t.total_hours > 40) ? ['PENDING', 'OVERTIME'] : ['PENDING'],
          attachment: null,
          tasks: t.tasks.map(tk => ({
            date: t.date,
            code: tk.project_id.slice(0, 8).toUpperCase(),
            task: tk.description,
            notes: '',
            hours: tk.hours
          }))
        }));

        setPendingList(pendingItems);
        if (pendingItems.length > 0 && !selectedPendingId) {
          setSelectedPendingId(pendingItems[0].id);
        }
      }

      if (empRes && empRes.length > 0) {
        setEmployees(empRes);
        setUserRoster(empRes.map(e => ({
          id: e.id,
          initials: e.name.slice(0, 2).toUpperCase(),
          name: e.name,
          email: e.email,
          department: e.department_name || e.department_id,
          role: e.role,
          status: 'ACTIVE',
          requires_password_change: e.requires_password_change || 0
        })));
        
        // Build team roster for manager view with dynamic hours from PostgreSQL
        setTeamRoster(empRes.map((e, idx) => {
          const totalEmpHrs = empHoursMap[e.id] || empHoursMap[e.name.toLowerCase()] || 0;
          return {
            id: idx + 1,
            initials: e.name.slice(0, 2).toUpperCase(),
            name: e.name,
            title: e.role === 'manager' ? 'Manager' : 'Employee',
            department: e.department_name || e.department_id,
            department_id: e.department_id,
            hours: totalEmpHrs,
            status: totalEmpHrs > 0 ? 'Submitted' : 'Pending',
            isOvertime: totalEmpHrs > 40
          };
        }));
      }
    } catch (err) {
      console.error("Error loading data from PostgreSQL:", err);
    }
  };

  const toggleTheme = () => {
    const nextTheme = themeMode === 'dark' ? 'light' : 'dark';
    setThemeMode(nextTheme);
    showNotification("success", `Switched to BroTime ${nextTheme === 'dark' ? 'Dark' : 'Light'} Mode.`);
  };

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 6000);
  };

  // User Resolution
  const currentUserObj = userRoster.find(u => u.id === currentUser || u.email.toLowerCase() === loginEmail.toLowerCase().trim()) || 
    employees.find(e => e.id === currentUser || e.email.toLowerCase() === loginEmail.toLowerCase().trim()) || 
    { id: 'admin', name: 'System Admin', role: 'manager', department: 'Engineering', department_id: 'engineering', requires_password_change: 0 };
  
  const isManager = currentUserObj.role === 'manager' || currentUser === 'admin';
  const selectedPendingItem = pendingList.find(item => item.id === selectedPendingId) || pendingList[0];

  // Timesheets specific to current active user
  const userTimesheets = allTimesheets.filter(t => 
    t.employee_id === currentUserObj.id || 
    (t.employee_name && t.employee_name.toLowerCase() === currentUserObj.name.toLowerCase())
  );

  // Dynamic Metrics for Manager Oversight
  const pendingHoursSum = pendingList.reduce((sum, item) => sum + (item.total_hours || 0), 0);
  const teamRosterHoursSum = teamRoster.reduce((sum, row) => sum + (row.hours || 0), 0);
  
  // Calculate Grand Total Hours dynamically
  const dynamicTotalTeamHours = teamRosterHoursSum > 0 ? teamRosterHoursSum : pendingHoursSum;
  const dynamicOvertimeCount = teamRoster.filter(r => r.hours > 40).length + pendingList.filter(p => p.total_hours > 40).length;

  // Sign In handler with Password Change Redirect Enforcement
  const handleLoginSubmit = (e) => {
    if (e) e.preventDefault();
    let matchedEmp = userRoster.find(emp => emp.email.toLowerCase() === loginEmail.toLowerCase().trim()) ||
                     employees.find(emp => emp.email.toLowerCase() === loginEmail.toLowerCase().trim());
    
    if (matchedEmp) {
      setCurrentUser(matchedEmp.id || matchedEmp.name.toLowerCase().replace(/[^a-z0-9]/g, '_'));
      
      // Mandatory Password Reset Redirect check
      if (matchedEmp.requires_password_change === 1) {
        setAuthMode('reset');
        showNotification("error", "First-time login detected. You must change your temporary password before proceeding.");
        return;
      }
    } else {
      setCurrentUser('admin');
    }

    setIsAuthenticated(true);
    showNotification("success", `Welcome back to BroTime, ${matchedEmp ? matchedEmp.name : 'System Admin'}!`);
  };

  const handleQuickLogin = (empId) => {
    const matched = userRoster.find(u => u.id === empId) || employees.find(e => e.id === empId);
    if (matched) {
      setCurrentUser(matched.id);
      setLoginEmail(matched.email);
      showNotification("success", `Signed in as ${matched.name}`);
    } else {
      setCurrentUser('admin');
      setLoginEmail('admin@company.com');
      showNotification("success", `Signed in as System Admin`);
    }

    setActivePanel('dashboard');
    setIsAuthenticated(true);
  };

  // Switch Active User Dropdown Handler
  const handleSwitchUser = (userId) => {
    const matched = userRoster.find(u => u.id === userId) || employees.find(e => e.id === userId);
    if (matched) {
      setCurrentUser(matched.id);
      setLoginEmail(matched.email);
      showNotification("success", `Switched active profile to ${matched.name} (${matched.role === 'manager' ? 'Manager' : 'Employee'})`);
    }
  };

  // Admin Create User Handler (Generates Auto-Password)
  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) {
      showNotification("error", "Please provide name and email.");
      return;
    }

    const tempPass = `BroTime@123`;

    // Post user to PostgreSQL DB
    try {
      const res = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newUserName,
          email: newUserEmail,
          department_id: newUserDept,
          role: newUserRole.toLowerCase()
        })
      });
      const createdData = await res.json();
      setLastCreatedUserTempPass({ name: newUserName, email: newUserEmail, tempPass: createdData.auto_password || tempPass });
      await fetchData();
    } catch (err) {
      console.log("Error creating user in PostgreSQL:", err);
    }

    setNewUserName('');
    setNewUserEmail('');
    showNotification("success", `Created user ${newUserName} in PostgreSQL database.`);
  };

  // Create Department / Branch Handler
  const handleCreateDepartment = async (e) => {
    e.preventDefault();
    if (!newDeptName) {
      showNotification("error", "Please enter a department/branch name.");
      return;
    }

    const newDeptObj = {
      id: newDeptName.toLowerCase().replace(/[^a-z0-9]/g, '_'),
      name: newDeptName,
      lead_manager: newDeptLead || 'System Admin'
    };

    try {
      await fetch('/api/departments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newDeptObj)
      });
      await fetchData();
    } catch (err) {
      console.log("Error creating department:", err);
    }

    setNewDeptName('');
    setNewDeptLead('');
    showNotification("success", `Branch / Department "${newDeptName}" added to PostgreSQL.`);
  };

  // Reset Password Submit Handler
  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    if (newPasswordVal.length < 8) {
      showNotification("error", "New password must be at least 8 characters.");
      return;
    }
    if (newPasswordVal !== confirmPasswordVal) {
      showNotification("error", "New passwords do not match.");
      return;
    }

    try {
      await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: loginEmail,
          new_password: newPasswordVal
        })
      });
      await fetchData();
    } catch (err) {}

    showNotification("success", "Password updated successfully! Welcome to BroTime.");
    setIsAuthenticated(true);
    setActivePanel('dashboard');
  };

  // Quick Log Entry Handler with Document Attachment & Live Admin Sync
  const handleQuickLogSubmit = async (e) => {
    e.preventDefault();
    if (!logDescription) {
      showNotification("error", "Please enter task description.");
      return;
    }

    const hours = parseFloat(logHoursVal) || 3.5;
    const projObj = projects.find(p => p.id === logProject) || projects[0];

    // 1. Update Employee Weekly Rows Grid
    const updatedRows = [...weeklyRows];
    let foundRow = updatedRows.find(r => r.project_id === logProject);
    if (foundRow) {
      foundRow.hours[3] = (foundRow.hours[3] || 0) + hours; // Log Thursday hours
    } else {
      updatedRows.push({
        project_id: logProject,
        tag: 'DEV',
        description: logDescription,
        hours: [0, 0, 0, hours, 0, 0, 0]
      });
    }
    setWeeklyRows(updatedRows);

    // 2. Save to PostgreSQL Database via Batch API
    try {
      await fetch('/api/timesheets/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employee_id: currentUserObj.id || 'admin',
          week_start_date: weekMonday,
          rows: updatedRows
        })
      });
      
      // Re-fetch data from PostgreSQL to reflect live hours across all dashboards
      await fetchData();
    } catch (err) {
      console.log("Logged timesheet locally");
    }

    setLogDescription('');
    setLogFile(null);
    setShowQuickEntryModal(false);
    showNotification("success", `Logged ${hours}h for ${projObj.name} under ${currentUserObj.name}. Saved to PostgreSQL!`);
  };

  // Open Revise Timesheet Modal
  const handleOpenReviseModal = (ts) => {
    setSelectedReviseTimesheet(ts);
    setReviseHoursVal(ts.total_hours ? ts.total_hours.toString() : '8.0');
    setReviseDescriptionVal(ts.tasks && ts.tasks.length > 0 ? ts.tasks[0].description : 'Revised work entry per manager feedback');
    setShowReviseModal(true);
  };

  // Handle Employee Save & Resubmit Revised Timesheet
  const handleResubmitRevisedTimesheet = async (e) => {
    e.preventDefault();
    const revisedHours = parseFloat(reviseHoursVal) || 8.0;

    // 1. Update local weekly grid
    const updatedRows = [...weeklyRows];
    if (updatedRows.length > 0) {
      updatedRows[0].hours[3] = revisedHours;
      updatedRows[0].description = reviseDescriptionVal || updatedRows[0].description;
    } else {
      updatedRows.push({
        project_id: 'phoenix',
        tag: 'DEV',
        description: reviseDescriptionVal || 'Revised work entry per manager feedback',
        hours: [0, 0, 0, revisedHours, 0, 0, 0]
      });
    }
    setWeeklyRows(updatedRows);

    // 2. Save batch to PostgreSQL (which resets status to 'pending')
    try {
      await fetch('/api/timesheets/batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          employee_id: currentUserObj.id || 'admin',
          week_start_date: weekMonday,
          rows: updatedRows
        })
      });
      await fetchData();
    } catch (err) {
      console.log("Resubmitted revised timesheet locally");
    }

    setShowReviseModal(false);
    showNotification("success", `Timesheet revised to ${revisedHours}h and resubmitted to manager for review!`);
  };

  // Approval Handlers with Feedback Persistence to PostgreSQL
  const handleApproveTimesheet = async (id) => {
    const feedbackText = approvalFeedback || 'Approved by Manager';
    try {
      await fetch(`/api/timesheets/${id}/review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'approved',
          feedback: feedbackText,
          reviewed_by: currentUserObj.name,
          employee_id: selectedPendingItem?.employee_id
        })
      });
      await fetchData();
      showNotification("success", `Timesheet approved in PostgreSQL with manager note: "${feedbackText}".`);
    } catch (err) {
      setPendingList(pendingList.filter(p => p.id !== id));
    }
    setApprovalFeedback('');
  };

  const handleRejectTimesheet = async (id) => {
    if (!approvalFeedback) {
      showNotification("error", "Feedback message is required when rejecting a timesheet.");
      return;
    }

    try {
      await fetch(`/api/timesheets/${id}/review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'rejected',
          feedback: approvalFeedback,
          reviewed_by: currentUserObj.name,
          employee_id: selectedPendingItem?.employee_id
        })
      });
      await fetchData();
      showNotification("success", `Timesheet rejected. Feedback sent to employee: "${approvalFeedback}".`);
    } catch (err) {
      setPendingList(pendingList.filter(p => p.id !== id));
    }
    setApprovalFeedback('');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthMode('signin');
    showNotification("success", "Logged out successfully.");
  };

  const handlePrevWeek = () => setWeekMonday(addDays(weekMonday, -7));
  const handleNextWeek = () => setWeekMonday(addDays(weekMonday, 7));

  // Live Password Criteria Checks
  const has8Chars = newPasswordVal.length >= 8;
  const hasNumber = /\d/.test(newPasswordVal);
  const hasUppercase = /[A-Z]/.test(newPasswordVal);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(newPasswordVal);

  const handleNavClick = (panel) => {
    setActivePanel(panel);
  };

  // Filtered Team Roster for Managers
  const filteredTeamRoster = teamRoster.filter(r => {
    if (selectedDeptFilter !== 'all' && r.department_id !== selectedDeptFilter) return false;
    if (searchQuery && !r.name.toLowerCase().includes(searchQuery.toLowerCase()) && !r.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  // Filtered User Roster for Settings
  const filteredUserRoster = userRoster.filter(u => {
    if (searchQuery && !u.name.toLowerCase().includes(searchQuery.toLowerCase()) && !u.email.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  // Personal Calculations for Employee
  const dailyTotals = [0, 1, 2, 3, 4, 5, 6].map(dayIndex => {
    return weeklyRows.reduce((sum, row) => sum + Number(row.hours[dayIndex] || 0), 0);
  });
  const weeklyGrandTotal = dailyTotals.reduce((sum, val) => sum + val, 0);

  // ================= SIGN IN & RESET PASSWORD PAGES =================
  if (!isAuthenticated) {
    if (authMode === 'reset') {
      return (
        <div data-theme={themeMode} className="min-h-screen bg-[var(--bg-base)] flex flex-col justify-center items-center py-10 px-4 select-none font-sans">
          <div className="flex flex-col items-center mb-6">
            <BrotimeLogoMark className="w-14 h-14 mb-3 shadow-xl" />
            <h1 className="text-4xl font-extrabold text-[var(--text-primary)] tracking-tight mb-1 font-heading">BroTime</h1>
            <p className="text-[#26c9cb] text-xs font-bold tracking-widest uppercase font-heading">WORKFORCE SYSTEM</p>
          </div>

          <div className="w-full max-w-[460px] bg-[var(--bg-card)] border border-[#26c9cb]/30 rounded-2xl p-8 shadow-2xl space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] font-heading mb-2">Welcome to BroTime!</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                For security, please set a new password. This ensures your timesheets and data remain completely confidential.
              </p>
            </div>

            <form onSubmit={handleResetPasswordSubmit} className="space-y-5">
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 font-heading">
                  CURRENT (AUTO-GENERATED) PASSWORD
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input 
                    type="password" 
                    placeholder="Enter current password"
                    value={currentAutoPass}
                    onChange={(e) => setCurrentAutoPass(e.target.value)}
                    className="form-input text-xs font-mono py-3 pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 font-heading">
                  NEW PASSWORD
                </label>
                <div className="relative mb-3">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input 
                    type="password" 
                    placeholder="Create new password"
                    value={newPasswordVal}
                    onChange={(e) => setNewPasswordVal(e.target.value)}
                    className="form-input text-xs font-mono py-3 pl-10"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                  <div className={`flex items-center gap-1.5 font-medium ${has8Chars ? 'text-[#06c56d]' : 'text-slate-500'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>8+ characters</span>
                  </div>

                  <div className={`flex items-center gap-1.5 font-medium ${hasNumber ? 'text-[#06c56d]' : 'text-slate-500'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>1 Number</span>
                  </div>

                  <div className={`flex items-center gap-1.5 font-medium ${hasUppercase ? 'text-[#06c56d]' : 'text-slate-500'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>1 Uppercase</span>
                  </div>

                  <div className={`flex items-center gap-1.5 font-medium ${hasSpecial ? 'text-[#06c56d]' : 'text-slate-500'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>1 Special</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 font-heading">
                  CONFIRM NEW PASSWORD
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input 
                    type="password" 
                    placeholder="Re-enter new password"
                    value={confirmPasswordVal}
                    onChange={(e) => setConfirmPasswordVal(e.target.value)}
                    className="form-input text-xs font-mono py-3 pl-10"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="btn btn-primary w-full h-12 text-xs rounded-xl shadow-lg flex items-center justify-center tracking-wider uppercase mt-6 font-heading"
              >
                UPDATE PASSWORD
              </button>
            </form>

            <div className="text-center pt-2 border-t border-slate-800/80">
              <button 
                onClick={() => setAuthMode('signin')}
                className="text-xs text-slate-400 hover:text-[#26c9cb] font-medium flex items-center justify-center gap-1.5 mx-auto"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
              </button>
            </div>
          </div>

          <footer className="mt-6 text-center text-xs text-slate-500">
            <p>© 2024 BroTime Systems. All rights reserved.</p>
          </footer>
        </div>
      );
    }

    // Default BroTime Sign In View
    return (
      <div data-theme={themeMode} className="min-h-screen bg-[var(--bg-base)] flex flex-col justify-center items-center py-10 px-4 select-none font-sans">
        <div className="flex flex-col items-center mb-6">
          <BrotimeLogoMark className="w-16 h-16 mb-4 shadow-xl" />
          <h1 className="text-5xl font-extrabold text-[var(--text-primary)] tracking-tight mb-1 font-heading">BroTime</h1>
          <p className="text-[#26c9cb] text-xs font-bold tracking-widest uppercase font-heading">WORKFORCE SYSTEM</p>
        </div>

        <div className="w-full max-w-[440px] bg-[var(--bg-card)] border border-[#26c9cb]/30 rounded-2xl p-8 shadow-2xl space-y-6">
          <form onSubmit={handleLoginSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 font-heading">
                CORPORATE EMAIL
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input 
                  type="email" 
                  placeholder="admin@company.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="form-input text-sm py-3 pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 font-heading">
                  PASSWORD
                </label>
                <a href="#reset" onClick={(e) => { e.preventDefault(); setAuthMode('reset'); }} className="text-xs text-[#26c9cb] hover:underline font-medium">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="form-input text-sm py-3 pl-10 pr-10 font-mono"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input 
                type="checkbox" 
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 text-[#26c9cb] focus:ring-[#26c9cb] cursor-pointer"
              />
              <label htmlFor="remember" className="text-xs text-slate-300 font-medium cursor-pointer">
                Keep me signed in on this device
              </label>
            </div>

            <button 
              type="submit"
              className="btn btn-primary w-full h-12 text-sm rounded-xl shadow-lg flex items-center justify-center font-heading tracking-wide"
            >
              Sign In to BroTime
            </button>
          </form>

          <div className="relative flex items-center justify-center my-6">
            <div className="border-t border-slate-800 w-full"></div>
            <span className="bg-[var(--bg-card)] px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 absolute font-heading">
              SELECT ACCOUNT TO SIGN IN
            </span>
          </div>

          <div className="pt-2 text-center flex flex-col gap-2">
            {userRoster.map(u => (
              <button key={u.id} onClick={() => handleQuickLogin(u.id)} className="w-full py-2.5 px-3 bg-[#124949]/30 hover:bg-[#124949]/60 text-[#26c9cb] rounded-xl border border-[#26c9cb]/30 font-bold transition-all flex items-center justify-between font-heading">
                <span>{u.name} ({u.role === 'manager' ? 'Admin/Manager' : 'Employee'})</span>
                <span className="text-[10px] text-slate-400 font-normal font-sans">{u.email}</span>
              </button>
            ))}
          </div>
        </div>

        <footer className="mt-6 text-center text-xs text-slate-500 space-y-1">
          <p>© 2024 BroTime Systems. All rights reserved.</p>
        </footer>
      </div>
    );
  }

  // ================= MAIN AUTHENTICATED APP LAYOUT =================
  return (
    <div data-theme={themeMode} className="app-container font-sans">
      
      {/* SideNavBar Layout */}
      <nav className="sidebar">
        <div>
          {/* Brand Logo Header */}
          <div className="flex items-center gap-3 mb-8 px-2 py-1">
            <BrotimeLogoMark className="w-9 h-9" />
            <div>
              <span className="font-extrabold text-[var(--text-primary)] text-xl tracking-tight block leading-none font-heading">BroTime</span>
              <span className="text-[10px] text-[#26c9cb] font-semibold block mt-1 tracking-wider uppercase font-heading">WORKFORCE SYSTEM</span>
            </div>
          </div>

          {/* Role-Based Nav Links */}
          <div className="space-y-1">
            <div 
              onClick={() => handleNavClick('dashboard')} 
              className={`nav-link ${activePanel === 'dashboard' ? 'active' : ''}`}
            >
              <Grid className="w-4 h-4 text-slate-400" />
              <span>Dashboard</span>
            </div>

            <div 
              onClick={() => handleNavClick('timesheets')} 
              className={`nav-link ${activePanel === 'timesheets' ? 'active' : ''}`}
            >
              <Clock className="w-4 h-4 text-slate-400" />
              <span>Timesheets</span>
            </div>

            {/* Admin / Manager Only Nav Items */}
            {isManager && (
              <>
                <div 
                  onClick={() => handleNavClick('approvals')} 
                  className={`nav-link ${activePanel === 'approvals' ? 'active' : ''}`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                      <CheckSquare className="w-4 h-4 text-slate-400" />
                      <span>Approvals</span>
                    </div>
                    {pendingList.length > 0 && (
                      <span className="w-5 h-5 bg-[#26c9cb] text-[#042425] text-[10px] font-extrabold rounded-full flex items-center justify-center font-heading">
                        {pendingList.length}
                      </span>
                    )}
                  </div>
                </div>

                <div 
                  onClick={() => handleNavClick('reports')} 
                  className={`nav-link ${activePanel === 'reports' ? 'active' : ''}`}
                >
                  <BarChart2 className="w-4 h-4 text-slate-400" />
                  <span>Reports</span>
                </div>

                <div 
                  onClick={() => handleNavClick('settings')} 
                  className={`nav-link ${activePanel === 'settings' ? 'active' : ''}`}
                >
                  <Settings className="w-4 h-4 text-slate-400" />
                  <span>Settings</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Bottom CTA & Profile Card */}
        <div className="space-y-4 pt-4 border-t border-[var(--border-color)]">
          <button 
            onClick={() => setShowQuickEntryModal(true)}
            className="btn btn-primary w-full h-10 text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 font-heading"
          >
            <Plus className="w-4 h-4" /> Log Hours
          </button>

          {/* User Profile Card */}
          <div className="flex items-center justify-between p-2.5 bg-[var(--bg-card)] rounded-xl border border-[var(--border-color)]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#124949] flex items-center justify-center text-xs font-bold text-[#26c9cb] border border-[#26c9cb]/40 font-heading">
                {currentUserObj.name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <span className="text-xs font-bold text-[var(--text-primary)] block truncate leading-tight font-heading">{currentUserObj.name}</span>
                <span className="text-[10px] text-slate-400 block truncate">{isManager ? 'System Admin / Manager' : 'Employee'}</span>
              </div>
            </div>

            <button 
              onClick={handleLogout}
              className="text-slate-500 hover:text-red-400 p-1.5 rounded transition-colors"
              title="Log Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Panel View */}
      <div className="main-content">
        
        {/* TopNavBar Header Controls */}
        <header className="flex justify-between items-center mb-6 bg-[var(--bg-header)] px-6 py-3 rounded-2xl border border-[var(--border-color)] shadow-sm">
          <h1 className="text-2xl font-bold text-[var(--text-primary)] font-heading tracking-tight">
            {activePanel === 'settings' ? 'Organization Management' : 
             activePanel === 'approvals' ? 'Pending Approvals' :
             activePanel === 'reports' ? 'Analytics Export' :
             activePanel === 'timesheets' ? 'Timesheets History' :
             (isManager ? 'Manager Oversight' : 'Employee Dashboard')}
          </h1>

          <div className="flex items-center gap-4">
            {/* Active User Switcher Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 font-heading">Active User:</span>
              <select 
                value={currentUserObj.id}
                onChange={(e) => handleSwitchUser(e.target.value)}
                className="form-select text-xs py-1.5 w-48 rounded-xl font-bold text-[#26c9cb] bg-[#124949]/30 border-[#26c9cb]/40"
              >
                {userRoster.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role === 'manager' ? 'Admin' : 'Employee'})
                  </option>
                ))}
              </select>
            </div>

            {isManager && activePanel === 'dashboard' && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-400 font-heading">Department:</span>
                <select 
                  value={selectedDeptFilter}
                  onChange={(e) => setSelectedDeptFilter(e.target.value)}
                  className="form-select text-xs py-1.5 w-40 rounded-xl"
                >
                  <option value="all">All Departments</option>
                  {departments.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="relative w-48">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search BroTime..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input text-xs pl-9 pr-4 py-1.5 rounded-xl"
              />
            </div>

            <div className="flex items-center gap-3">
              {/* Sun / Moon Theme Toggle Button */}
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-color)] text-slate-400 hover:text-[#26c9cb] transition-colors"
                title={`Switch to ${themeMode === 'dark' ? 'Light' : 'Dark'} Mode`}
              >
                {themeMode === 'dark' ? <Sun className="w-4 h-4 text-[#c5f784]" /> : <Moon className="w-4 h-4 text-[#26c9cb]" />}
              </button>

              <button className="text-slate-400 hover:text-[#26c9cb] transition-colors p-1" title="Notifications">
                <Bell className="w-4 h-4" />
              </button>
              <button className="text-slate-400 hover:text-[#26c9cb] transition-colors p-1" title="Help">
                <HelpCircle className="w-4 h-4" />
              </button>
              <div className="w-7 h-7 rounded-full bg-[#124949] flex items-center justify-center text-xs font-bold text-[#26c9cb] border border-[#26c9cb]/40 font-heading">
                {currentUserObj.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {notification && (
          <div className={`p-4 mb-6 rounded-xl text-sm font-semibold border ${
            notification.type === 'success' ? 'bg-[#06c56d]/15 border-[#06c56d]/40 text-[#06c56d]' : 'bg-red-950/40 border-red-900 text-red-300'
          }`}>
            {notification.message}
          </div>
        )}

        {/* Temporary Auto-Generated Password Notice Banner (Shown after Admin creates user) */}
        {lastCreatedUserTempPass && isManager && activePanel === 'settings' && (
          <div className="bg-[#26c9cb]/10 border border-[#26c9cb]/40 p-4 rounded-2xl mb-6 flex justify-between items-center">
            <div>
              <strong className="text-sm text-[#26c9cb] font-bold block font-heading">New User Created: {lastCreatedUserTempPass.name} ({lastCreatedUserTempPass.email})</strong>
              <p className="text-xs text-slate-300 mt-0.5">
                Auto-Generated Temporary Password: <code className="bg-[var(--bg-input)] px-2 py-0.5 rounded font-mono text-[#26c9cb] font-bold border border-[#26c9cb]/40">{lastCreatedUserTempPass.tempPass}</code> 
                <span className="text-slate-400 ml-2">(User will be forced to change this password on first login).</span>
              </p>
            </div>
            <button onClick={() => setLastCreatedUserTempPass(null)} className="text-slate-400 hover:text-white text-xs font-bold px-2 py-1">
              Dismiss
            </button>
          </div>
        )}

        {/* ================= DASHBOARD PANEL ================= */}
        {activePanel === 'dashboard' && (
          <>
            {isManager ? (
              /* MANAGER OVERSIGHT VIEW */
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-lg flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 font-heading">TOTAL TEAM HOURS</span>
                      <div className="w-8 h-8 rounded-full bg-[#26c9cb]/15 flex items-center justify-center">
                        <Clock className="w-4 h-4 text-[#26c9cb]" />
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-extrabold text-[var(--text-primary)] font-mono flex items-baseline">
                        {dynamicTotalTeamHours.toFixed(1)}
                      </div>
                      <div className="text-xs font-bold text-[#06c56d] mt-2 flex items-center gap-1">
                        <ArrowUp className="w-3.5 h-3.5" /> Dynamic Team Logged Hours
                      </div>
                    </div>
                  </div>

                  <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-lg flex flex-col justify-between relative overflow-hidden">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 font-heading">OVERTIME ALERTS</span>
                      <div className="w-8 h-8 rounded-full bg-[#c5f784]/20 flex items-center justify-center">
                        <AlertTriangle className="w-4 h-4 text-[#c5f784]" />
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-extrabold text-[var(--text-primary)] font-mono">{dynamicOvertimeCount}</div>
                      <div className="text-xs text-slate-400 mt-2 font-medium">{dynamicOvertimeCount > 0 ? 'Team members near capacity' : 'No overtime warnings'}</div>
                    </div>
                  </div>

                  <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-lg flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 font-heading font-heading">MISSING TIMESHEETS</span>
                      <div className="w-8 h-8 rounded-full bg-[#124949] flex items-center justify-center">
                        <FileText className="w-4 h-4 text-[#26c9cb]" />
                      </div>
                    </div>
                    <div>
                      <div className="text-4xl font-extrabold text-[var(--text-primary)] font-mono">{pendingList.length}</div>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs text-slate-400 font-medium">Pending approvals</span>
                        {pendingList.length > 0 && (
                          <button 
                            onClick={() => setActivePanel('approvals')}
                            className="text-xs text-[#26c9cb] font-bold hover:underline font-heading"
                          >
                            Review All
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-7 shadow-lg">
                  <h2 className="text-xl font-bold text-[var(--text-primary)] font-heading mb-6">Team Status</h2>
                  <div className="table-container border-0 bg-transparent overflow-x-auto">
                    <table className="table min-w-full">
                      <thead>
                        <tr>
                          <th>EMPLOYEE</th>
                          <th>DEPARTMENT</th>
                          <th>HOURS LOGGED</th>
                          <th>SUBMISSION STATUS</th>
                          <th className="text-right">ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredTeamRoster.map((row) => (
                          <tr key={row.id} className="border-b border-[var(--border-color)]">
                            <td className="py-3.5">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-[#124949] flex items-center justify-center text-xs font-bold text-[#26c9cb] border border-[#26c9cb]/30 font-heading">
                                  {row.initials}
                                </div>
                                <div>
                                  <strong className="text-sm font-bold text-[var(--text-primary)] block font-heading">{row.name}</strong>
                                  <span className="text-xs text-slate-400">{row.title}</span>
                                </div>
                              </div>
                            </td>
                            <td className="text-xs text-slate-300 font-medium">{row.department}</td>
                            <td className={`font-mono font-bold text-sm ${row.isOvertime ? 'text-[#c5f784]' : 'text-[var(--text-primary)]'}`}>
                              {row.hours.toFixed(1)}h
                            </td>
                            <td>
                              <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full ${
                                row.hours > 0 ? 'bg-[#06c56d]/15 border border-[#06c56d]/40 text-[#06c56d]' : 'bg-[#26c9cb]/15 border border-[#26c9cb]/40 text-[#26c9cb]'
                              }`}>
                                <Clock className="w-3.5 h-3.5" /> {row.hours > 0 ? 'Submitted' : 'Pending'}
                              </span>
                            </td>
                            <td className="text-right">
                              {pendingList.length > 0 ? (
                                <button onClick={() => setActivePanel('approvals')} className="text-xs text-slate-300 font-semibold hover:text-[#26c9cb]">Review</button>
                              ) : (
                                <button onClick={() => showNotification("success", `Sent reminder to ${row.name}.`)} className="text-xs text-[#26c9cb] font-semibold hover:underline">Remind</button>
                              )}
                            </td>
                          </tr>
                        ))}

                        {filteredTeamRoster.length === 0 && (
                          <tr>
                            <td colSpan="5" className="text-center py-8 text-slate-500 text-xs italic">
                              No employees in roster yet. Use Settings &gt; Add New User to populate team members.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            ) : (
              /* EMPLOYEE PERSONAL DASHBOARD VIEW */
              <div className="space-y-6">
                {/* PROMINENT BRAND-COMPLIANT MANAGER FEEDBACK BANNER */}
                {userTimesheets.some(t => t.feedback) ? (
                  <div className="p-5 bg-[var(--bg-card)] border-2 border-[#26c9cb] rounded-2xl mb-6 shadow-xl space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-3">
                      <h3 className="text-base font-extrabold text-[var(--text-primary)] font-heading flex items-center gap-2">
                        <MessageSquare className="w-5 h-5 text-[#26c9cb]" />
                        <span>Manager Review & Feedback Log</span>
                      </h3>
                      <span className="text-xs font-bold text-[#26c9cb] font-heading">
                        {userTimesheets.filter(t => t.feedback).length} Review Note(s)
                      </span>
                    </div>

                    <div className="space-y-4">
                      {userTimesheets.filter(t => t.feedback).map((t, idx) => {
                        const isRejected = t.status === 'rejected';
                        const isApproved = t.status === 'approved';

                        if (themeMode === 'light') {
                          // LIGHT THEME BRANDING (Clean white cards, high-contrast dark slate text)
                          return (
                            <div 
                              key={idx} 
                              className={`p-5 rounded-2xl border-2 shadow-sm transition-all ${
                                isRejected 
                                  ? 'bg-[#fff5f5] border-[#f87171]' 
                                  : isApproved
                                  ? 'bg-[#f0fdf4] border-[#34d399]'
                                  : 'bg-[#f0fdfa] border-[#26c9cb]'
                              }`}
                            >
                              <div className="flex justify-between items-center mb-2.5">
                                <div className="flex items-center gap-2">
                                  <span className={`px-3 py-1 text-xs font-extrabold rounded-full uppercase tracking-wider font-heading flex items-center gap-1.5 shadow-sm ${
                                    isRejected 
                                      ? 'bg-[#dc2626] text-white' 
                                      : isApproved 
                                      ? 'bg-[#059669] text-white' 
                                      : 'bg-[#0d9488] text-white'
                                  }`}>
                                    {isApproved ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                                    STATUS: {t.status.toUpperCase()}
                                  </span>
                                  <span className="text-xs font-extrabold text-slate-700 font-heading">({t.date})</span>
                                </div>

                                <span className="text-xs font-bold text-slate-700 font-mono">
                                  Reviewed by: <strong className="text-slate-900 font-extrabold underline">{t.reviewed_by || 'System Admin'}</strong>
                                </span>
                              </div>

                              <div className="mt-3 p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1 font-heading">MANAGER FEEDBACK & COMMENTS:</span>
                                <p className="text-sm font-bold text-slate-900 leading-relaxed font-mono">
                                  "{t.feedback}"
                                </p>
                              </div>

                              {isRejected && (
                                <div className="mt-3.5 pt-3.5 border-t border-red-200 flex justify-between items-center">
                                  <span className="text-xs font-bold text-[#991b1b] font-heading">
                                    Action Required: Please reduce/edit hours and resubmit.
                                  </span>
                                  <button 
                                    onClick={() => handleOpenReviseModal(t)}
                                    className="py-2.5 px-4 bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-extrabold rounded-xl font-heading shadow-md transition-all flex items-center gap-2 border-0 cursor-pointer"
                                  >
                                    <RotateCcw className="w-4 h-4" /> Revise & Resubmit Timesheet
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        } else {
                          // DARK THEME BRANDING
                          return (
                            <div 
                              key={idx} 
                              className={`p-5 rounded-2xl border-2 shadow-md transition-all ${
                                isRejected 
                                  ? 'bg-[#1c0a0c] border-[#ef4444]' 
                                  : isApproved
                                  ? 'bg-[#062016] border-[#10b981]'
                                  : 'bg-[#0c2e30] border-[#26c9cb]'
                              }`}
                            >
                              <div className="flex justify-between items-center mb-2.5">
                                <div className="flex items-center gap-2">
                                  <span className={`px-3 py-1 text-xs font-extrabold rounded-full uppercase tracking-wider font-heading flex items-center gap-1.5 shadow ${
                                    isRejected 
                                      ? 'bg-[#ef4444] text-white' 
                                      : isApproved 
                                      ? 'bg-[#10b981] text-[#042425]' 
                                      : 'bg-[#26c9cb] text-[#042425]'
                                  }`}>
                                    {isApproved ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                                    STATUS: {t.status.toUpperCase()}
                                  </span>
                                  <span className="text-xs font-extrabold text-slate-300 font-heading">({t.date})</span>
                                </div>

                                <span className="text-xs font-bold text-slate-300 font-mono">
                                  Reviewed by: <strong className="text-white font-extrabold underline">{t.reviewed_by || 'System Admin'}</strong>
                                </span>
                              </div>

                              <div className="mt-3 p-3.5 rounded-xl bg-[#091416] border border-slate-700 shadow-inner">
                                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#26c9cb] block mb-1 font-heading">MANAGER FEEDBACK & COMMENTS:</span>
                                <p className="text-sm font-bold text-white leading-relaxed font-mono">
                                  "{t.feedback}"
                                </p>
                              </div>

                              {isRejected && (
                                <div className="mt-3.5 pt-3.5 border-t border-red-900/60 flex justify-between items-center">
                                  <span className="text-xs font-bold text-[#fca5a5] font-heading">
                                    Action Required: Please reduce/edit hours and resubmit.
                                  </span>
                                  <button 
                                    onClick={() => handleOpenReviseModal(t)}
                                    className="py-2.5 px-4 bg-[#ef4444] hover:bg-[#dc2626] text-white text-xs font-extrabold rounded-xl font-heading shadow-lg transition-all flex items-center gap-2 border-0 cursor-pointer"
                                  >
                                    <RotateCcw className="w-4 h-4" /> Revise & Resubmit Timesheet
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        }
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl mb-4 text-xs text-slate-400 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#26c9cb]" />
                      <span>Manager Review Feedback will appear here as soon as your manager reviews your submitted timesheet.</span>
                    </div>
                    <span className="text-[10px] font-bold text-[#26c9cb] px-2 py-0.5 bg-[#124949]/30 rounded uppercase">Awaiting Manager Review</span>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-7 flex flex-col justify-between shadow-lg">
                    <div>
                      <h2 className="text-2xl font-bold text-[var(--text-primary)] font-heading mb-2">Weekly Summary ({currentUserObj.name})</h2>
                      <p className="text-sm text-slate-400 max-w-lg leading-relaxed">
                        Log your daily project hours and submit your weekly task breakdown by Friday 5 PM.
                      </p>
                    </div>

                    <div className="mt-12 pt-6 border-t border-[var(--border-color)]">
                      <div className="flex justify-between items-end mb-3">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-1 font-heading">TOTAL HOURS</span>
                          <div className="text-4xl font-extrabold text-[var(--text-primary)] font-mono">
                            {weeklyGrandTotal.toFixed(1)} <span className="text-lg font-normal text-slate-500">/ 40h</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-bold text-[#26c9cb] block font-heading">
                            {Math.round((weeklyGrandTotal / 40) * 100)}% Complete
                          </span>
                          <span className="text-xs text-slate-400 font-medium">
                            {(40 - weeklyGrandTotal).toFixed(1)}h remaining
                          </span>
                        </div>
                      </div>

                      <div className="w-full h-2.5 bg-[var(--bg-input)] rounded-full overflow-hidden border border-[var(--border-color)]">
                        <div 
                          className="h-full bg-gradient-to-r from-[#26c9cb] to-[#06c56d] rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, Math.round((weeklyGrandTotal / 40) * 100))}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-7 shadow-lg flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-full bg-[#26c9cb]/15 flex items-center justify-center mb-4">
                      <Plus className="w-6 h-6 text-[#26c9cb]" />
                    </div>
                    <h2 className="text-xl font-bold text-[var(--text-primary)] font-heading mb-1">Log Time</h2>
                    <p className="text-xs text-slate-400 mb-6">Enter your hours for today's tasks.</p>

                    <button 
                      onClick={() => setShowQuickEntryModal(true)}
                      className="btn btn-primary w-full h-11 text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 font-heading"
                    >
                      Quick Entry
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-8 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-7 shadow-lg">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h2 className="text-xl font-bold text-[var(--text-primary)] font-heading">Current Week</h2>
                        <span className="text-xs text-slate-400">{formatWeekRange(weekMonday)}</span>
                      </div>

                      <div className="flex items-center gap-1 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl p-1">
                        <button onClick={handlePrevWeek} className="p-1 hover:bg-[#26c9cb]/10 rounded-lg text-slate-400">
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button onClick={handleNextWeek} className="p-1 hover:bg-[#26c9cb]/10 rounded-lg text-slate-400">
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="table-container border-0 bg-transparent overflow-x-auto">
                      <table className="table min-w-full">
                        <thead>
                          <tr>
                            <th className="w-56 font-heading">PROJECT / TASK</th>
                            <th className="text-center w-14 font-heading">MON</th>
                            <th className="text-center w-14 font-heading">TUE</th>
                            <th className="text-center w-14 font-heading">WED</th>
                            <th className="text-center w-14 text-[#26c9cb] font-heading">THU</th>
                            <th className="text-center w-14 font-heading">FRI</th>
                            <th className="text-right w-16 text-[#26c9cb] font-heading">TOTAL</th>
                          </tr>
                        </thead>
                        <tbody>
                          {weeklyRows.map((row, idx) => {
                            const rTotal = row.hours.reduce((sum, h) => sum + h, 0);
                            return (
                              <tr key={idx} className="border-b border-[var(--border-color)]">
                                <td className="py-3.5">
                                  <div className="font-semibold text-[var(--text-primary)] text-sm font-heading">{row.project_id === 'phoenix' ? 'Project Phoenix' : (row.project_id === 'portal' ? 'Acme Corp Portal' : 'Internal Admin')}</div>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className="text-[9px] font-bold px-1.5 py-0.5 bg-[#124949] text-[#26c9cb] rounded uppercase tracking-wider whitespace-nowrap">
                                      {row.tag || 'DEV'}
                                    </span>
                                    <span className="text-xs text-slate-400">{row.description}</span>
                                  </div>
                                </td>

                                {[0, 1, 2, 3, 4].map(dIdx => (
                                  <td key={dIdx} className={`text-center font-mono text-xs ${dIdx === 3 ? 'bg-[#26c9cb]/10 font-bold text-[#26c9cb]' : ''}`}>
                                    {row.hours[dIdx] > 0 ? (
                                      <span className={`inline-block px-2 py-1 rounded ${dIdx === 3 ? 'bg-[#26c9cb]/20 text-[#26c9cb]' : 'text-slate-300'}`}>
                                        {row.hours[dIdx].toFixed(1)}
                                      </span>
                                    ) : '-'}
                                  </td>
                                ))}

                                <td className="text-right font-mono font-bold text-[var(--text-primary)] text-xs py-3.5 pr-2">
                                  {rTotal.toFixed(1)}
                                </td>
                              </tr>
                            );
                          })}

                          <tr className="bg-[var(--bg-input)] font-bold border-t-2 border-[var(--border-color)]">
                            <td className="text-right pr-4 py-3.5 text-xs text-slate-400 uppercase tracking-wider font-heading">DAILY TOTALS</td>
                            {dailyTotals.slice(0, 5).map((tot, idx) => (
                              <td key={idx} className={`text-center font-mono text-xs ${idx === 3 ? 'text-[#26c9cb]' : 'text-[var(--text-primary)]'}`}>
                                {tot.toFixed(1)}
                              </td>
                            ))}
                            <td className="text-right font-mono font-bold text-[#26c9cb] text-xs py-3.5 pr-2">
                              {weeklyGrandTotal.toFixed(1)}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-7 shadow-lg flex flex-col justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-[var(--text-primary)] font-heading mb-6">Recent Submissions</h2>
                      <div className="space-y-4">
                        {userTimesheets.length > 0 ? (
                          userTimesheets.map((ts, idx) => (
                            <div key={idx} className="p-4 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl space-y-2.5">
                              <div className="flex items-center justify-between">
                                <div>
                                  <strong className="text-sm text-[var(--text-primary)] font-semibold block font-heading">Logged Timesheet</strong>
                                  <span className="text-xs text-slate-400 block mt-0.5">{(ts.total_hours || 0).toFixed(1)} Hours ({ts.date})</span>
                                </div>
                                <span className={`px-2.5 py-1 text-[10px] font-extrabold rounded-full uppercase tracking-wider font-heading ${
                                  ts.status === 'approved' ? 'bg-[#06c56d] text-[#042425]' :
                                  ts.status === 'rejected' ? 'bg-red-600 text-white font-extrabold' :
                                  'bg-[#26c9cb] text-[#042425]'
                                }`}>
                                  {ts.status.toUpperCase()}
                                </span>
                              </div>
                              {ts.feedback ? (
                                <div className="pt-2 border-t border-[var(--border-color)]">
                                  <span className="text-[11px] font-bold text-[#26c9cb] block mb-1 font-heading flex items-center gap-1">
                                    <MessageSquare className="w-3 h-3" /> Manager Feedback ({ts.reviewed_by || 'Manager'}):
                                  </span>
                                  <p className="text-xs font-bold text-slate-900 dark:text-white bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-[#26c9cb]/40 font-mono shadow-sm">
                                    "{ts.feedback}"
                                  </p>
                                  {ts.status === 'rejected' && (
                                    <button 
                                      onClick={() => handleOpenReviseModal(ts)}
                                      className="mt-2 text-xs text-red-500 font-extrabold hover:underline flex items-center gap-1"
                                    >
                                      <RotateCcw className="w-3.5 h-3.5" /> Revise Hours Now
                                    </button>
                                  )}
                                </div>
                              ) : (
                                <div className="pt-2 border-t border-[var(--border-color)] text-[11px] text-slate-400 italic">
                                  Status: {ts.status.toUpperCase()} (Awaiting manager review notes)
                                </div>
                              )}
                            </div>
                          ))
                        ) : (
                          weeklyGrandTotal > 0 ? (
                            <div className="p-4 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl space-y-2">
                              <div className="flex items-center justify-between">
                                <div>
                                  <strong className="text-sm text-[var(--text-primary)] font-semibold block font-heading">Logged Project Hours</strong>
                                  <span className="text-xs text-slate-400 block mt-0.5">{weeklyGrandTotal.toFixed(1)} Total Hours</span>
                                </div>
                                <span className="px-2.5 py-1 bg-[#26c9cb] text-[#042425] text-[10px] font-extrabold rounded-full uppercase tracking-wider font-heading">
                                  PENDING
                                </span>
                              </div>
                              <div className="pt-2 border-t border-[var(--border-color)] text-[11px] text-slate-400 italic">
                                Submitted for manager review. Feedback will appear here once reviewed.
                              </div>
                            </div>
                          ) : (
                            <p className="text-xs text-slate-500 italic">No submissions for this week yet.</p>
                          )
                        )}
                      </div>
                    </div>

                    <button onClick={() => setActivePanel('timesheets')} className="btn btn-secondary w-full h-11 font-bold text-xs rounded-xl transition-all mt-6 font-heading">
                      View All History
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* ================= TIMESHEETS HISTORY PANEL ================= */}
        {activePanel === 'timesheets' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-extrabold text-[var(--text-primary)] font-heading">Timesheets History</h1>
                <p className="text-sm text-slate-400 mt-1">Full record of submitted timesheets and manager review notes for {currentUserObj.name}.</p>
              </div>
              <button onClick={() => setShowQuickEntryModal(true)} className="btn btn-primary py-2.5 px-5 text-xs font-bold rounded-xl font-heading flex items-center gap-2">
                <Plus className="w-4 h-4" /> Log New Hours
              </button>
            </div>

            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-7 shadow-lg">
              <div className="table-container border-0 bg-transparent overflow-x-auto">
                <table className="table min-w-full">
                  <thead>
                    <tr>
                      <th className="font-heading">DATE / PERIOD</th>
                      <th className="font-heading">HOURS</th>
                      <th className="font-heading">STATUS</th>
                      <th className="font-heading">MANAGER FEEDBACK & REASON</th>
                      <th className="text-right font-heading font-heading font-heading">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userTimesheets.map((ts, idx) => (
                      <tr key={idx} className="border-b border-[var(--border-color)]">
                        <td className="py-4 text-xs font-bold text-[var(--text-primary)] font-heading">{ts.date}</td>
                        <td className="font-mono font-bold text-sm text-[var(--text-primary)]">{(ts.total_hours || 0).toFixed(1)}h</td>
                        <td>
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full ${
                            ts.status === 'approved' ? 'bg-[#06c56d] text-[#042425]' :
                            ts.status === 'rejected' ? 'bg-red-600 text-white font-extrabold' :
                            'bg-[#26c9cb] text-[#042425]'
                          }`}>
                            <Clock className="w-3.5 h-3.5" /> {ts.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4">
                          {ts.feedback ? (
                            <div className="p-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl shadow-sm">
                              <span className="text-[10px] font-extrabold text-[#26c9cb] block mb-0.5 font-heading">💬 Manager Comment ({ts.reviewed_by || 'Manager'}):</span>
                              <p className="text-xs font-bold text-slate-900 dark:text-white font-mono">"{ts.feedback}"</p>
                            </div>
                          ) : (
                            <span className="text-xs text-slate-500 italic">Awaiting manager review notes</span>
                          )}
                        </td>
                        <td className="text-right text-xs font-medium py-4">
                          {ts.status === 'rejected' ? (
                            <button 
                              onClick={() => handleOpenReviseModal(ts)}
                              className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold rounded-xl transition-all shadow inline-flex items-center gap-1"
                            >
                              <RotateCcw className="w-3.5 h-3.5" /> Revise & Resubmit
                            </button>
                          ) : (
                            <span className="text-slate-400">{ts.reviewed_by || 'Pending Review'}</span>
                          )}
                        </td>
                      </tr>
                    ))}

                    {userTimesheets.length === 0 && (
                      <tr>
                        <td colSpan="5" className="text-center py-10 text-slate-500 text-xs italic">
                          No timesheet history found for {currentUserObj.name}. Use Log Hours to create your first entry!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= MASTER-DETAIL PENDING APPROVALS PANEL ================= */}
        {activePanel === 'approvals' && isManager && (
          <div className="space-y-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-extrabold text-[var(--text-primary)] font-heading">Pending Approvals</h1>
                <p className="text-sm text-slate-400 mt-1">Review and process timesheets submitted by employees.</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => { setPendingList([]); showNotification("success", "Rejected all pending timesheets."); }} className="btn btn-secondary py-2.5 px-4 text-xs font-bold rounded-xl font-heading">Reject All</button>
                <button onClick={() => { setPendingList([]); showNotification("success", "Approved all pending timesheets."); }} className="btn btn-primary py-2.5 px-4 text-xs font-bold rounded-xl font-heading">Approve All ({pendingList.length})</button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: REQUIRES ACTION Queue List (Col-4) */}
              <div className="lg:col-span-4 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-5 shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4 pb-3 border-b border-[var(--border-color)]">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 font-heading">REQUIRES ACTION ({pendingList.length})</span>
                    <Filter className="w-4 h-4 text-slate-500" />
                  </div>

                  <div className="space-y-3">
                    {pendingList.map((item) => (
                      <div 
                        key={item.id}
                        onClick={() => setSelectedPendingId(item.id)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all ${
                          selectedPendingId === item.id 
                            ? 'bg-[#26c9cb]/10 border-[#26c9cb] shadow-md' 
                            : 'bg-[var(--bg-input)] border-[var(--border-color)] hover:border-[#26c9cb]/40'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#124949] flex items-center justify-center text-xs font-bold text-[#26c9cb] border border-[#26c9cb]/40 font-heading">
                              {item.name.charAt(0)}
                            </div>
                            <div>
                              <strong className="text-sm font-bold text-[var(--text-primary)] block font-heading">{item.name}</strong>
                              <span className="text-xs text-slate-400">{item.department}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-mono font-bold text-[var(--text-primary)] block">{item.total_hours.toFixed(1)}h</span>
                            <span className="text-[10px] text-slate-500">{item.dates}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 mt-3 pl-12">
                          {item.badges.map((b, bIdx) => (
                            <span key={bIdx} className={`text-[9px] font-extrabold px-2 py-0.5 rounded border uppercase tracking-wider whitespace-nowrap font-heading ${
                              b === 'OVERTIME' ? 'bg-[#c5f784]/20 border-[#c5f784]/40 text-[#c5f784]' : 'bg-[#06c56d]/15 border-[#06c56d]/40 text-[#06c56d]'
                            }`}>{b}</span>
                          ))}
                        </div>
                      </div>
                    ))}

                    {pendingList.length === 0 && (
                      <div className="p-8 text-center text-slate-500 text-xs italic">No pending timesheets in queue.</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Selected Employee Detail Review (Col-8) */}
              {selectedPendingItem ? (
                <div className="lg:col-span-8 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-7 shadow-lg space-y-6">
                  <div className="flex justify-between items-center pb-6 border-b border-[var(--border-color)]">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#124949] flex items-center justify-center text-base font-bold text-[#26c9cb] border border-[#26c9cb]/40 font-heading">
                        {selectedPendingItem.name.charAt(0)}
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-[var(--text-primary)] font-heading">{selectedPendingItem.name}</h2>
                        <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                          <span>💼 {selectedPendingItem.title}</span>
                          <span>📅 {selectedPendingItem.dates}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl text-center min-w-[120px]">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-0.5 font-heading">Total Hours</span>
                      <div className="text-2xl font-extrabold text-[#26c9cb] font-mono">
                        {selectedPendingItem.total_hours.toFixed(1)} <span className="text-xs text-slate-500 font-normal">/ {selectedPendingItem.target_hours.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="table-container border-0 bg-transparent overflow-x-auto">
                    <table className="table min-w-full">
                      <thead>
                        <tr>
                          <th className="w-28 font-heading">Date</th>
                          <th className="w-32 font-heading">Project Code</th>
                          <th className="font-heading">Task & Notes</th>
                          <th className="w-20 text-right font-heading">Hours</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedPendingItem.tasks.map((t, tIdx) => (
                          <tr key={tIdx} className="border-b border-[var(--border-color)]">
                            <td className="text-xs text-slate-300 font-semibold py-3.5 whitespace-nowrap">{t.date}</td>
                            <td className="py-3.5"><span className="text-[10px] font-bold px-2 py-1 bg-[#124949] text-[#26c9cb] rounded border border-[#26c9cb]/30 font-mono whitespace-nowrap inline-block">{t.code}</span></td>
                            <td className="py-3.5">
                              <strong className="text-sm font-semibold text-[var(--text-primary)] block font-heading">{t.task}</strong>
                              {t.notes && <p className="text-xs text-slate-400 mt-0.5 italic">{t.notes}</p>}
                            </td>
                            <td className="text-right font-mono font-bold text-[var(--text-primary)] text-sm py-3.5">{t.hours.toFixed(1)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {selectedPendingItem.attachment && (
                    <div className="p-4 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Paperclip className="w-4 h-4 text-[#26c9cb]" />
                        <div>
                          <strong className="text-xs font-bold text-[var(--text-primary)] block font-heading">{selectedPendingItem.attachment.name}</strong>
                          <span className="text-[10px] text-slate-400">{selectedPendingItem.attachment.size}</span>
                        </div>
                      </div>
                      <button className="text-xs text-[#26c9cb] font-bold hover:underline flex items-center gap-1 font-heading">
                        <Download className="w-3.5 h-3.5" /> Download Attachment
                      </button>
                    </div>
                  )}

                  <div className="pt-2">
                    <label className="block text-xs font-semibold text-slate-300 mb-2 font-heading">Manager Comments (Sent directly to employee)</label>
                    <textarea 
                      rows="3"
                      placeholder="Add feedback regarding overtime or specific entries (e.g. Approved, great work! or Please reduce Thursday hours from 10.5h to 8.0h)..."
                      value={approvalFeedback}
                      onChange={(e) => setApprovalFeedback(e.target.value)}
                      className="form-textarea text-xs py-2.5 rounded-xl font-bold"
                    />
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-[var(--border-color)]">
                    <span className="text-xs text-slate-400">Timesheet requires action.</span>
                    <div className="flex items-center gap-3">
                      <button onClick={() => handleRejectTimesheet(selectedPendingItem.id)} className="btn btn-secondary py-2.5 px-6 text-xs font-bold rounded-xl font-heading">Reject</button>
                      <button onClick={() => handleApproveTimesheet(selectedPendingItem.id)} className="btn btn-primary py-2.5 px-6 text-xs font-bold rounded-xl font-heading">Approve Timesheet</button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="lg:col-span-8 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-12 text-center text-slate-500 text-sm">Select a pending timesheet to review details.</div>
              )}
            </div>
          </div>
        )}

        {/* ================= ORGANIZATION MANAGEMENT / SETTINGS PANEL ================= */}
        {activePanel === 'settings' && isManager && (
          <div className="space-y-6">
            <div className="mb-6">
              <h1 className="text-3xl font-extrabold text-[var(--text-primary)] font-heading">Organization Management</h1>
              <p className="text-sm text-slate-400 mt-1">Configure users, departments, and theme preferences for BroTime.</p>
            </div>

            {/* Theme Preference Settings Card */}
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-lg flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#26c9cb]/15 flex items-center justify-center text-[#26c9cb]">
                  {themeMode === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] font-heading">Application Theme</h3>
                  <p className="text-xs text-slate-400">Choose between BroTime Dark Mode and Clean Light Mode.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-[var(--bg-input)] p-1.5 rounded-xl border border-[var(--border-color)]">
                <button 
                  onClick={() => setThemeMode('dark')} 
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all font-heading flex items-center gap-2 ${
                    themeMode === 'dark' ? 'bg-[#26c9cb] text-[#042425]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" /> Dark Mode
                </button>
                <button 
                  onClick={() => setThemeMode('light')} 
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all font-heading flex items-center gap-2 ${
                    themeMode === 'light' ? 'bg-[#26c9cb] text-[#042425]' : 'text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" /> Light Mode
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Add New User Card (Col-5) */}
              <div className="lg:col-span-5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-7 shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border-color)]">
                    <UserPlus className="w-5 h-5 text-[#26c9cb]" />
                    <h2 className="text-lg font-bold text-[var(--text-primary)] font-heading">Add New User</h2>
                  </div>

                  <form onSubmit={handleCreateUser} className="space-y-5">
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 font-heading">FULL NAME</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Jane Doe"
                        value={newUserName}
                        onChange={(e) => setNewUserName(e.target.value)}
                        className="form-input text-xs py-2.5 rounded-xl"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 font-heading">EMAIL ADDRESS</label>
                      <input 
                        type="email" 
                        placeholder="jane.doe@company.com"
                        value={newUserEmail}
                        onChange={(e) => setNewUserEmail(e.target.value)}
                        className="form-input text-xs py-2.5 rounded-xl"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 font-heading">DEPARTMENT / BRANCH</label>
                      <select 
                        value={newUserDept}
                        onChange={(e) => setNewUserDept(e.target.value)}
                        className="form-select text-xs py-2.5 rounded-xl"
                      >
                        {departments.map(d => (
                          <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 font-heading">ROLE LEVEL</label>
                      <div className="flex items-center gap-6 pt-1">
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
                          <input 
                            type="radio" 
                            name="role_level"
                            value="Standard"
                            checked={newUserRole === 'Standard'}
                            onChange={(e) => setNewUserRole(e.target.value)}
                            className="text-[#26c9cb] focus:ring-[#26c9cb]"
                          /> Standard
                        </label>
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
                          <input 
                            type="radio" 
                            name="role_level"
                            value="Manager"
                            checked={newUserRole === 'Manager'}
                            onChange={(e) => setNewUserRole(e.target.value)}
                            className="text-[#26c9cb] focus:ring-[#26c9cb]"
                          /> Manager
                        </label>
                        <label className="flex items-center gap-2 text-xs font-semibold text-slate-300 cursor-pointer">
                          <input 
                            type="radio" 
                            name="role_level"
                            value="Admin"
                            checked={newUserRole === 'Admin'}
                            onChange={(e) => setNewUserRole(e.target.value)}
                            className="text-[#26c9cb] focus:ring-[#26c9cb]"
                          /> Admin
                        </label>
                      </div>
                    </div>

                    <div className="flex justify-end items-center gap-3 pt-6 border-t border-[var(--border-color)] mt-6">
                      <button type="button" onClick={() => { setNewUserName(''); setNewUserEmail(''); }} className="btn btn-secondary py-2 px-5 text-xs rounded-xl font-bold font-heading">CLEAR</button>
                      <button type="submit" className="btn btn-primary py-2 px-6 text-xs rounded-xl font-bold font-heading">CREATE USER</button>
                    </div>
                  </form>
                </div>
              </div>

              {/* New Department & Active Roster Table (Col-7) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <Building className="w-5 h-5 text-[#26c9cb]" />
                    <h2 className="text-lg font-bold text-[var(--text-primary)] font-heading">New Department / Branch</h2>
                  </div>

                  <form onSubmit={handleCreateDepartment} className="flex gap-4 items-end">
                    <div className="flex-1">
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5 font-heading">DEPARTMENT / BRANCH NAME</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Accounts, Tech"
                        value={newDeptName}
                        onChange={(e) => setNewDeptName(e.target.value)}
                        className="form-input text-xs py-2 rounded-xl"
                        required
                      />
                    </div>

                    <div className="flex-1">
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5 font-heading">LEAD MANAGER</label>
                      <select 
                        value={newDeptLead}
                        onChange={(e) => setNewDeptLead(e.target.value)}
                        className="form-select text-xs py-2 rounded-xl"
                      >
                        <option value="">Assign Lead</option>
                        <option value="System Admin">System Admin</option>
                      </select>
                    </div>

                    <button type="submit" className="btn btn-secondary py-2 px-4 text-xs rounded-xl font-bold whitespace-nowrap font-heading">ADD DEPT</button>
                  </form>
                </div>

                <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-lg">
                  <div className="flex border-b border-[var(--border-color)] mb-4">
                    <button 
                      onClick={() => setOrgTab('users')}
                      className={`py-2 px-4 text-xs font-extrabold tracking-wider border-b-2 transition-all font-heading ${
                        orgTab === 'users' ? 'border-[#26c9cb] text-[#26c9cb]' : 'border-transparent text-slate-400 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      ACTIVE USERS ({filteredUserRoster.length})
                    </button>
                    <button 
                      onClick={() => setOrgTab('departments')}
                      className={`py-2 px-4 text-xs font-extrabold tracking-wider border-b-2 transition-all font-heading ${
                        orgTab === 'departments' ? 'border-[#26c9cb] text-[#26c9cb]' : 'border-transparent text-slate-400 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      DEPARTMENTS & BRANCHES ({departments.length})
                    </button>
                  </div>

                  {orgTab === 'users' && (
                    <div className="table-container border-0 bg-transparent overflow-x-auto">
                      <table className="table min-w-full">
                        <thead>
                          <tr>
                            <th className="font-heading">USER</th>
                            <th className="font-heading">DEPARTMENT / BRANCH</th>
                            <th className="text-right font-heading">STATUS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredUserRoster.map((u, uIdx) => (
                            <tr key={uIdx} className="border-b border-[var(--border-color)]">
                              <td className="py-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-[#124949] flex items-center justify-center text-xs font-bold text-[#26c9cb] border border-[#26c9cb]/30 font-heading">
                                    {u.initials}
                                  </div>
                                  <div>
                                    <strong className="text-xs font-bold text-[var(--text-primary)] block font-heading">{u.name}</strong>
                                    <span className="text-[11px] text-slate-400">{u.email}</span>
                                  </div>
                                </div>
                              </td>
                              <td><span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-[#124949] text-[#26c9cb] rounded border border-[#26c9cb]/30">{u.department}</span></td>
                              <td className="text-right">
                                <span className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded border uppercase tracking-wider font-heading ${
                                  u.status === 'ACTIVE' ? 'bg-[#06c56d]/15 border-[#06c56d]/40 text-[#06c56d]' : 'bg-slate-800 border-slate-700 text-slate-400'
                                }`}>{u.status}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {orgTab === 'departments' && (
                    <div className="table-container border-0 bg-transparent overflow-x-auto">
                      <table className="table min-w-full">
                        <thead>
                          <tr>
                            <th className="font-heading">BRANCH / DEPARTMENT</th>
                            <th className="font-heading">LEAD MANAGER</th>
                            <th className="text-right font-heading">STATUS</th>
                          </tr>
                        </thead>
                        <tbody>
                          {departments.map((d, dIdx) => (
                            <tr key={dIdx} className="border-b border-[var(--border-color)]">
                              <td className="py-3 font-bold text-[var(--text-primary)] text-xs font-heading">{d.name}</td>
                              <td className="text-xs text-slate-400">{d.lead_manager || 'System Admin'}</td>
                              <td className="text-right">
                                <span className="text-[9px] font-extrabold px-2.5 py-0.5 bg-[#06c56d]/15 border border-[#06c56d]/40 text-[#06c56d] rounded uppercase tracking-wider font-heading">ACTIVE</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal: Quick Entry Drawer */}
        {showQuickEntryModal && (
          <div className="drawer-backdrop" onClick={() => setShowQuickEntryModal(false)}>
            <div className="drawer" onClick={(e) => e.stopPropagation()}>
              <div className="drawer-header">
                <div>
                  <h2 className="text-lg font-bold text-[var(--text-primary)] font-heading">Log Hours - Quick Entry ({currentUserObj.name})</h2>
                  <span className="text-xs text-slate-400 block mt-0.5">Record task hours for today</span>
                </div>
                <button onClick={() => setShowQuickEntryModal(false)} className="text-slate-400 hover:text-[var(--text-primary)]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleQuickLogSubmit} className="drawer-body space-y-4">
                <div>
                  <label className="form-label font-heading">Project</label>
                  <select 
                    value={logProject}
                    onChange={(e) => setLogProject(e.target.value)}
                    className="form-select text-xs py-2.5 rounded-xl"
                  >
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label font-heading">Task Description</label>
                  <textarea 
                    rows="3"
                    placeholder="Describe what you worked on..."
                    value={logDescription}
                    onChange={(e) => setLogDescription(e.target.value)}
                    className="form-textarea text-xs py-2 rounded-xl font-bold"
                    required
                  />
                </div>

                <div>
                  <label className="form-label font-heading">Hours Spent</label>
                  <input 
                    type="number" 
                    step="0.5" 
                    min="0.5" 
                    max="24"
                    value={logHoursVal}
                    onChange={(e) => setLogHoursVal(e.target.value)}
                    className="form-input text-xs py-2.5 font-mono rounded-xl font-bold"
                    required
                  />
                </div>

                <div>
                  <label className="form-label font-heading">Attachments (Optional)</label>
                  <label className="border-2 border-dashed border-[#26c9cb]/30 hover:border-[#26c9cb] bg-[var(--bg-input)] rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors text-center">
                    <UploadCloud className="w-6 h-6 text-[#26c9cb] mb-1" />
                    <span className="text-xs font-semibold text-[var(--text-primary)] block font-heading">Click to upload or drag and drop</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">SVG, PNG, JPG or PDF</span>
                    <input type="file" className="hidden" onChange={(e) => setLogFile(e.target.files[0])} />
                  </label>
                  {logFile && (
                    <span className="text-[10px] text-[#06c56d] mt-1 block font-bold">Attached: {logFile.name}</span>
                  )}
                </div>

                <div className="drawer-footer pt-4">
                  <button type="submit" className="btn btn-primary w-full py-3 text-xs font-bold rounded-xl font-heading">
                    Submit Log
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Revise & Resubmit Timesheet Drawer */}
        {showReviseModal && selectedReviseTimesheet && (
          <div className="drawer-backdrop" onClick={() => setShowReviseModal(false)}>
            <div className="drawer border-2 border-red-500" onClick={(e) => e.stopPropagation()}>
              <div className="drawer-header bg-red-950/20">
                <div>
                  <h2 className="text-lg font-extrabold text-[var(--text-primary)] font-heading flex items-center gap-2">
                    <RotateCcw className="w-5 h-5 text-red-500" /> Revise & Resubmit Timesheet
                  </h2>
                  <span className="text-xs text-slate-400 block mt-0.5 font-mono">Period: {selectedReviseTimesheet.date}</span>
                </div>
                <button onClick={() => setShowReviseModal(false)} className="text-slate-400 hover:text-[var(--text-primary)]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleResubmitRevisedTimesheet} className="drawer-body space-y-5">
                {/* Manager Feedback Banner in Revise Modal */}
                <div className="p-4 bg-red-50 dark:bg-red-950/80 border-2 border-red-500 rounded-xl space-y-1">
                  <span className="text-[11px] font-extrabold uppercase text-red-700 dark:text-red-300 font-heading block">
                    💬 MANAGER FEEDBACK ({selectedReviseTimesheet.reviewed_by || 'Manager'}):
                  </span>
                  <p className="text-sm font-bold text-red-950 dark:text-red-100 font-mono italic">
                    "{selectedReviseTimesheet.feedback}"
                  </p>
                </div>

                <div>
                  <label className="form-label font-heading">Revised Task Description</label>
                  <input 
                    type="text" 
                    value={reviseDescriptionVal}
                    onChange={(e) => setReviseDescriptionVal(e.target.value)}
                    className="form-input text-xs py-2.5 rounded-xl font-bold"
                    placeholder="Updated task description per manager notes"
                    required
                  />
                </div>

                <div>
                  <label className="form-label font-heading">Revised Hours (Adjusted as requested)</label>
                  <input 
                    type="number" 
                    step="0.5" 
                    min="0.5" 
                    max="24"
                    value={reviseHoursVal}
                    onChange={(e) => setReviseHoursVal(e.target.value)}
                    className="form-input text-sm py-3 font-mono rounded-xl font-bold border-2 border-[#26c9cb]"
                    required
                  />
                  <span className="text-[11px] text-slate-400 mt-1 block">
                    Original logged hours: <strong className="text-red-400 font-mono">{selectedReviseTimesheet.total_hours}h</strong>
                  </span>
                </div>

                <div className="drawer-footer pt-4 border-t border-[var(--border-color)]">
                  <button type="submit" className="btn btn-primary w-full py-3.5 text-xs font-bold rounded-xl font-heading shadow-xl flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" /> Save Revisions & Resubmit to Manager
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
