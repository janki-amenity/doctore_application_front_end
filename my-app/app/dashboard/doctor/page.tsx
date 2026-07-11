import { Calendar, Clock, User, CheckCircle2 } from "lucide-react";

export default function DoctorDashboard() {
  const appointments = [
    { time: "09:00 AM", patient: "Sarah Connor", type: "Checkup", status: "Completed" },
    { time: "10:30 AM", patient: "John Doe", type: "Consultation", status: "In Progress" },
    { time: "01:00 PM", patient: "Emma Watson", type: "Follow-up", status: "Upcoming" },
    { time: "02:45 PM", patient: "Michael Smith", type: "Results Review", status: "Upcoming" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome, Dr. Smith</h1>
          <p className="text-gray-500">Here's your schedule for today</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium">
            View Calendar
          </button>
          <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl transition-colors shadow-sm font-medium flex items-center gap-2">
            <User className="w-4 h-4" />
            New Patient
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Today's Appointments</h2>
              <span className="bg-teal-50 text-teal-700 text-xs font-bold px-3 py-1 rounded-full">4 Patients</span>
            </div>
            
            <div className="space-y-4">
              {appointments.map((apt, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-gray-50 hover:border-teal-100 hover:bg-teal-50/30 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold">
                      {apt.patient.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-teal-700 transition-colors">{apt.patient}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {apt.time} • {apt.type}
                      </p>
                    </div>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      apt.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-teal-600 to-teal-800 rounded-2xl shadow-sm p-6 text-white">
            <h2 className="text-lg font-semibold mb-2">Quick Stats</h2>
            <div className="space-y-4 mt-6">
              <div className="flex justify-between items-center">
                <span className="text-teal-100">Patients Seen</span>
                <span className="text-2xl font-bold">12</span>
              </div>
              <div className="w-full bg-teal-900/50 rounded-full h-2">
                <div className="bg-white rounded-full h-2 w-3/4"></div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-teal-500/30">
                <span className="text-teal-100">Pending Reports</span>
                <span className="text-2xl font-bold">3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
