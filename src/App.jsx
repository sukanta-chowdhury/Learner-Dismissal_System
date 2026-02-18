import React, { useState } from 'react';
import { 
  Smartphone, 
  Monitor, 
  ClipboardList, 
  User, 
  CheckCircle, 
  Clock, 
  ShieldCheck, 
  Menu,
  LogOut,
  Bell,
  QrCode,
} from 'lucide-react';

// --- Mock Data & Types ---
const INITIAL_STUDENTS = [
  { id: 'S001', name: 'Emma Thompson', grade: '4A', parent: 'Sarah Thompson', status: 'class', code: '8821' },
  { id: 'S002', name: 'Liam Wilson', grade: '2B', parent: 'Mike Wilson', status: 'class', code: '4490' },
  { id: 'S003', name: 'Olivia Davis', grade: '5C', parent: 'Jessica Davis', status: 'class', code: '1273' },
  { id: 'S004', name: 'Noah Martinez', grade: '1A', parent: 'Carlos Martinez', status: 'class', code: '5519' },
];

// Status constants for cleaner logic
const STATUS = {
  CLASS: 'class',       // In class
  READY: 'ready',       // Parent arrived, student called
  TRANSIT: 'transit',   // Student walking to car
  DONE: 'done',         // Safely with parent
};

export default function App() {
  const [activeView, setActiveView] = useState('parent'); // 'parent', 'dashboard', 'reception'
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [currentUser, setCurrentUser] = useState(INITIAL_STUDENTS[0]); // Simulating logged-in parent
  const [notification, setNotification] = useState(null);

  // Helper to update student status
  const updateStatus = (studentId, newStatus) => {
    setStudents(prev => prev.map(s => 
      s.id === studentId ? { ...s, status: newStatus } : s
    ));
    
    // Trigger notification simulation
    const student = students.find(s => s.id === studentId);
    if (student) {
      const msgs = {
        [STATUS.READY]: `📢 ${student.name} has been called to reception.`,
        [STATUS.TRANSIT]: `🚶 ${student.name} is on the way to the gate.`,
        [STATUS.DONE]: `✅ ${student.name} has been successfully dismissed.`,
      };
      if (msgs[newStatus]) showNotification(msgs[newStatus]);
    }
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Demo update: header text customized by Sukanta */}
      {/* --- Top Navigation Bar (Global) --- */}
      <nav className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-emerald-400" size={24} />
            <h1 className="font-bold text-lg tracking-wide hidden sm:block">
              SafeDismiss <span className="text-emerald-400">Pro</span> Demo
            </h1>
          </div>
          
          {/* View Switcher Controls */}
          <div className="flex bg-slate-800 rounded-lg p-1">
            <button 
              onClick={() => setActiveView('parent')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all ${activeView === 'parent' ? 'bg-emerald-500 text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              <Smartphone size={16} /> <span className="hidden sm:inline">Parent App</span>
            </button>
            <button 
              onClick={() => setActiveView('dashboard')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all ${activeView === 'dashboard' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              <Monitor size={16} /> <span className="hidden sm:inline">School Dashboard</span>
            </button>
            <button 
              onClick={() => setActiveView('reception')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all ${activeView === 'reception' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              <ClipboardList size={16} /> <span className="hidden sm:inline">Reception</span>
            </button>
          </div>
        </div>
      </nav>

      {/* --- Main Content Area --- */}
      <main className="max-w-6xl mx-auto p-4 md:p-8">
        
        {/* Notification Toast */}
        {notification && (
          <div className="fixed top-20 right-4 bg-slate-800 text-white px-4 py-3 rounded-lg shadow-xl animate-bounce flex items-center gap-3 z-50">
            <Bell className="text-emerald-400" size={20} />
            <p className="text-sm font-medium">{notification}</p>
          </div>
        )}

        {activeView === 'parent' && (
          <ParentView 
            user={currentUser} 
            setUser={setCurrentUser} 
            allStudents={students}
            updateStatus={updateStatus} 
          />
        )}

        {activeView === 'dashboard' && (
          <DashboardView students={students} />
        )}

        {activeView === 'reception' && (
          <ReceptionView 
            students={students} 
            updateStatus={updateStatus} 
          />
        )}
      </main>
    </div>
  );
}

// --- 1. Parent Mobile App Simulation ---
function ParentView({ user, setUser, allStudents, updateStatus }) {
  // Find current live data for the selected user
  const liveStudent = allStudents.find(s => s.id === user.id);
  const [verificationCode, setVerificationCode] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  // Simulate Camera Scan Process
  const handleScanTrigger = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      updateStatus(liveStudent.id, STATUS.READY);
    }, 2500); // 2.5 second scan simulation
  };

  const handleConfirmPickup = () => {
    if (verificationCode === liveStudent.code) {
      updateStatus(liveStudent.id, STATUS.DONE);
      setVerificationCode('');
    } else {
      alert("Incorrect Code! Please check the code provided at registration.");
    }
  };

  return (
    <div className="flex justify-center">
      {/* Mobile Frame */}
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl border-8 border-slate-900 overflow-hidden h-[720px] flex flex-col relative">
        {/* Dynamic Island / Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-20"></div>
        
        {/* --- CAMERA SCAN OVERLAY --- */}
        {isScanning && (
          <div className="absolute inset-0 bg-black z-50 flex flex-col items-center justify-center">
            <div className="w-64 h-64 border-2 border-emerald-500 rounded-xl relative overflow-hidden">
               <div className="absolute inset-0 bg-emerald-500/20 animate-pulse"></div>
               <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.8)] animate-[scan_2s_linear_infinite]"></div>
            </div>
            <p className="text-white mt-8 font-mono animate-pulse">Scanning Gate Code...</p>
            <button 
              onClick={() => setIsScanning(false)}
              className="mt-8 bg-white/20 text-white px-4 py-2 rounded-full text-sm"
            >
              Cancel
            </button>
            <style>{`
              @keyframes scan {
                0% { top: 0; }
                100% { top: 100%; }
              }
            `}</style>
          </div>
        )}

        {/* App Header */}
        <div className="bg-emerald-500 pt-10 pb-6 px-6 text-white rounded-b-3xl shadow-md z-10 relative">
          <div className="flex justify-between items-center mb-4">
            <Menu size={24} />
            <span className="font-semibold tracking-wider">SCHOOL PASS</span>
            <User size={24} />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-xl font-bold">
              {liveStudent.name.charAt(0)}
            </div>
            <div>
              <p className="text-emerald-50 text-xs uppercase font-semibold">Welcome Parent</p>
              <h2 className="text-xl font-bold">{liveStudent.parent}</h2>
            </div>
          </div>
        </div>

        {/* App Content */}
        <div className="flex-1 p-6 bg-slate-50 overflow-y-auto">
          
          {/* Student Selector */}
          <div className="mb-6">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Select Student</label>
            <select 
              className="w-full p-3 bg-white rounded-xl border border-slate-200 font-medium text-slate-700 shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              value={user.id}
              onChange={(e) => setUser(allStudents.find(s => s.id === e.target.value))}
            >
              {allStudents.map(s => <option key={s.id} value={s.id}>{s.name} ({s.grade})</option>)}
            </select>
          </div>

          {/* Status Card */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg text-slate-800">{liveStudent.name}</h3>
                <p className="text-slate-500 text-sm">{liveStudent.grade} • Class 204</p>
              </div>
              <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase ${
                liveStudent.status === STATUS.CLASS ? 'bg-slate-100 text-slate-500' :
                liveStudent.status === STATUS.READY ? 'bg-amber-100 text-amber-600' :
                liveStudent.status === STATUS.TRANSIT ? 'bg-blue-100 text-blue-600' :
                'bg-emerald-100 text-emerald-600'
              }`}>
                {liveStudent.status}
              </span>
            </div>

            {/* Stepper */}
            <div className="space-y-4 relative pl-4 border-l-2 border-slate-200 ml-2">
              <div className="relative">
                <div className={`absolute -left-[21px] top-1 w-4 h-4 rounded-full border-2 ${liveStudent.status !== STATUS.CLASS ? 'bg-emerald-500 border-emerald-500' : 'bg-white border-slate-300'}`}></div>
                <p className={`text-sm ${liveStudent.status !== STATUS.CLASS ? 'text-slate-800 font-medium' : 'text-slate-400'}`}>Arrive at Gate</p>
              </div>
              <div className="relative">
                <div className={`absolute -left-[21px] top-1 w-4 h-4 rounded-full border-2 ${[STATUS.TRANSIT, STATUS.DONE].includes(liveStudent.status) ? 'bg-emerald-500 border-emerald-500' : 'bg-white border-slate-300'}`}></div>
                <p className={`text-sm ${[STATUS.TRANSIT, STATUS.DONE].includes(liveStudent.status) ? 'text-slate-800 font-medium' : 'text-slate-400'}`}>Ready for Pickup</p>
              </div>
              <div className="relative">
                <div className={`absolute -left-[21px] top-1 w-4 h-4 rounded-full border-2 ${liveStudent.status === STATUS.DONE ? 'bg-emerald-500 border-emerald-500' : 'bg-white border-slate-300'}`}></div>
                <p className={`text-sm ${liveStudent.status === STATUS.DONE ? 'text-slate-800 font-medium' : 'text-slate-400'}`}>Dismissed</p>
              </div>
            </div>
          </div>

          {/* Action Area */}
          <div className="mt-auto">
            {liveStudent.status === STATUS.CLASS && (
              <div className="space-y-3">
                 <p className="text-xs text-center text-slate-400">Scan the code at the school gate to begin.</p>
                 <button 
                  onClick={handleScanTrigger}
                  className="w-full bg-slate-900 hover:bg-slate-800 active:scale-95 transition-all text-white py-4 rounded-xl font-bold shadow-lg flex items-center justify-center gap-3"
                >
                  <QrCode size={22} className="text-emerald-400" /> Scan Check-in QR
                </button>
              </div>
            )}

            {(liveStudent.status === STATUS.READY || liveStudent.status === STATUS.TRANSIT) && (
              <div className="space-y-3">
                <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl text-center">
                  <p className="text-amber-800 text-xs font-semibold mb-2">SECURITY EXIT PASS</p>
                  
                  {/* GENERATED QR CODE DISPLAY */}
                  <div className="bg-white p-2 rounded-lg border border-amber-200 inline-block mb-2 shadow-sm">
                    <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=SECURE-EXIT-${liveStudent.code}-${liveStudent.id}`} 
                        alt="Security QR" 
                        className="w-32 h-32"
                    />
                  </div>
                  
                  <div className="flex justify-center items-center gap-2">
                    <span className="text-xs text-slate-400 uppercase font-bold">Pin Code:</span>
                    <span className="font-mono text-xl font-bold tracking-widest text-slate-800">{liveStudent.code}</span>
                  </div>
                  <p className="text-amber-700/70 text-[10px] mt-2">Show this to security at the gate.</p>
                </div>
                
                <div className="pt-2">
                  <label className="text-xs font-bold text-slate-400 uppercase">Manual Verify (For Demo)</label>
                  <div className="flex gap-2 mt-1">
                    <input 
                      type="text" 
                      placeholder="Enter Pin"
                      className="flex-1 p-3 border rounded-xl outline-none focus:border-emerald-500"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                    />
                    <button 
                      onClick={handleConfirmPickup}
                      className="bg-emerald-600 text-white px-4 rounded-xl font-bold"
                    >
                      <CheckCircle size={20} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {liveStudent.status === STATUS.DONE && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Dismissal Complete</h3>
                <p className="text-slate-500 text-sm mt-2">A receipt has been sent to your email.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- 2. School Dashboard Simulation ---
function DashboardView({ students }) {
  const readyStudents = students.filter(s => s.status === STATUS.READY);
  const transitStudents = students.filter(s => s.status === STATUS.TRANSIT);
  
  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden shadow-2xl min-h-[600px] flex flex-col">
      <div className="bg-slate-800 p-6 flex justify-between items-center border-b border-slate-700">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Dismissal Dashboard</h2>
          <p className="text-slate-400 mt-1">Live Feed • {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
        </div>
        <div className="flex gap-4">
            <div className="text-right">
                <div className="text-2xl font-bold text-white">{students.filter(s => s.status === STATUS.CLASS).length}</div>
                <div className="text-xs text-slate-400 uppercase">In Class</div>
            </div>
            <div className="text-right border-l border-slate-700 pl-4">
                <div className="text-2xl font-bold text-emerald-400">{students.filter(s => s.status === STATUS.DONE).length}</div>
                <div className="text-xs text-slate-400 uppercase">Dismissed</div>
            </div>
        </div>
      </div>

      <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Column 1: Ready for Pickup (Waiting Room) */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
          <div className="bg-amber-500/20 p-4 border-b border-amber-500/30 flex items-center gap-3">
             <Clock className="text-amber-500" />
             <h3 className="font-bold text-amber-50 text-lg">CALLED TO GATE</h3>
             <span className="bg-amber-500 text-slate-900 text-xs font-bold px-2 py-0.5 rounded-full ml-auto">{readyStudents.length}</span>
          </div>
          <div className="p-4 space-y-3 flex-1 overflow-auto">
            {readyStudents.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-600">
                    <p>No students waiting</p>
                </div>
            ) : (
                readyStudents.map(student => (
                <div key={student.id} className="bg-white rounded-lg p-4 flex justify-between items-center shadow-lg border-l-4 border-amber-500 animate-pulse">
                    <div>
                    <h4 className="text-2xl font-bold text-slate-900">{student.name}</h4>
                    <p className="text-slate-500 font-medium">{student.grade} • {student.parent}</p>
                    </div>
                    <div className="text-right">
                        <span className="block text-3xl font-bold text-slate-200">Wait</span>
                    </div>
                </div>
                ))
            )}
          </div>
        </div>

        {/* Column 2: In Transit / Loading */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
          <div className="bg-emerald-500/20 p-4 border-b border-emerald-500/30 flex items-center gap-3">
             <LogOut className="text-emerald-500" />
             <h3 className="font-bold text-emerald-50 text-lg">LEAVING NOW</h3>
             <span className="bg-emerald-500 text-slate-900 text-xs font-bold px-2 py-0.5 rounded-full ml-auto">{transitStudents.length}</span>
          </div>
          <div className="p-4 space-y-3 flex-1 overflow-auto">
            {transitStudents.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-600">
                    <p>No students moving</p>
                </div>
            ) : (
                transitStudents.map(student => (
                <div key={student.id} className="bg-emerald-50 rounded-lg p-4 flex justify-between items-center shadow-lg border-l-4 border-emerald-500">
                    <div>
                    <h4 className="text-2xl font-bold text-slate-900">{student.name}</h4>
                    <p className="text-emerald-700 font-medium">Verified Code</p>
                    </div>
                    <CheckCircle className="text-emerald-500" size={32} />
                </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- 3. Reception Manual Override Simulation ---
function ReceptionView({ students, updateStatus }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.parent.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleManualAction = (studentId, action) => {
    updateStatus(studentId, action);
    setSelectedStudent(null);
    setSearchTerm('');
  };

  return (
    <div className="bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden min-h-[600px] flex flex-col md:flex-row">
      {/* Sidebar / List */}
      <div className="w-full md:w-1/3 bg-slate-50 border-r border-slate-200 p-4 flex flex-col">
        <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2"><ClipboardList size={20}/> Manual Entry Log</h3>
        
        <input 
          type="text" 
          placeholder="Search Student or Parent..." 
          className="w-full p-3 mb-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="flex-1 overflow-y-auto space-y-2">
            {filteredStudents.map(s => (
                <div 
                    key={s.id} 
                    onClick={() => setSelectedStudent(s)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${selectedStudent?.id === s.id ? 'bg-purple-100 border-purple-300 border' : 'bg-white border border-slate-100 hover:bg-slate-100'}`}
                >
                    <div className="flex justify-between">
                        <span className="font-bold text-slate-800">{s.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${s.status === STATUS.CLASS ? 'bg-slate-200' : 'bg-emerald-100 text-emerald-700'}`}>{s.status}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{s.grade} • {s.parent}</p>
                </div>
            ))}
        </div>
      </div>

      {/* Detail Action View */}
      <div className="flex-1 p-8 bg-white flex flex-col items-center justify-center">
        {selectedStudent ? (
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                        {selectedStudent.name.charAt(0)}
                    </div>
                    <h2 className="text-3xl font-bold text-slate-800">{selectedStudent.name}</h2>
                    <p className="text-slate-500 text-lg">{selectedStudent.parent} (ID Verified)</p>
                </div>

                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-6">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="block text-slate-400 text-xs font-bold uppercase">Current Status</span>
                            <span className="block font-medium text-slate-800 capitalize">{selectedStudent.status}</span>
                        </div>
                        <div>
                            <span className="block text-slate-400 text-xs font-bold uppercase">Unique Code</span>
                            <span className="block font-medium text-slate-800 font-mono">{selectedStudent.code}</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase text-center mb-2">Manual Actions</h4>
                    {selectedStudent.status === STATUS.CLASS && (
                        <button 
                            onClick={() => handleManualAction(selectedStudent.id, STATUS.READY)}
                            className="w-full bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-lg font-bold shadow-lg transition-transform active:scale-95"
                        >
                            Call to Reception
                        </button>
                    )}
                    {(selectedStudent.status === STATUS.READY || selectedStudent.status === STATUS.TRANSIT) && (
                         <button 
                            onClick={() => handleManualAction(selectedStudent.id, STATUS.TRANSIT)}
                            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-bold shadow-lg transition-transform active:scale-95"
                        >
                            Mark as In-Transit
                        </button>
                    )}
                     <button 
                        onClick={() => handleManualAction(selectedStudent.id, STATUS.DONE)}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-bold shadow-lg transition-transform active:scale-95"
                    >
                        Confirm Dismissal (ID Checked)
                    </button>
                </div>
            </div>
        ) : (
            <div className="text-center text-slate-400">
                <ClipboardList size={64} className="mx-auto mb-4 opacity-20" />
                <p>Select a student from the list to manage manual dismissal.</p>
            </div>
        )}
      </div>
    </div>
  );
}
