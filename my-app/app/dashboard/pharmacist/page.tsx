import { Pill, AlertTriangle, Package, CheckSquare } from "lucide-react";

export default function PharmacistDashboard() {
  const inventoryAlerts = [
    { item: "Amoxicillin 500mg", current: 45, threshold: 50, status: "Low Stock" },
    { item: "Ibuprofen 400mg", current: 12, threshold: 100, status: "Critical" },
  ];

  const prescriptions = [
    { id: "RX-8492", patient: "Michael Smith", doctor: "Dr. Sarah Connor", status: "Pending" },
    { id: "RX-8493", patient: "Emma Watson", doctor: "Dr. John Doe", status: "Processing" },
    { id: "RX-8494", patient: "Robert Johnson", doctor: "Dr. Emily Chen", status: "Ready" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pharmacy Dashboard</h1>
          <p className="text-gray-500">Inventory and Prescription Management</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition-colors shadow-sm font-medium flex items-center gap-2">
          <Package className="w-4 h-4" />
          Order Supplies
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
              <Pill className="w-5 h-5" />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Prescriptions Today</p>
            <p className="text-2xl font-bold text-gray-900">145</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-amber-100 text-amber-600 rounded-xl">
              <CheckSquare className="w-5 h-5" />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Pending Fulfillment</p>
            <p className="text-2xl font-bold text-gray-900">24</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Prescription Queue</h2>
          <div className="space-y-3">
            {prescriptions.map((rx) => (
              <div key={rx.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors">
                <div>
                  <h3 className="font-semibold text-gray-900">{rx.patient}</h3>
                  <p className="text-sm text-gray-500">{rx.id} • {rx.doctor}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    rx.status === 'Ready' ? 'bg-green-100 text-green-700' :
                    rx.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {rx.status}
                  </span>
                  <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">Process</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-red-50 rounded-2xl shadow-sm border border-red-100 p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h2 className="text-lg font-semibold text-red-900">Inventory Alerts</h2>
          </div>
          <div className="space-y-4">
            {inventoryAlerts.map((alert, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl border border-red-100">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-gray-900">{alert.item}</h3>
                  <span className="text-xs font-bold text-red-600 uppercase">{alert.status}</span>
                </div>
                <div className="flex items-end justify-between">
                  <p className="text-sm text-gray-500">
                    Current: <span className="font-bold text-gray-900">{alert.current}</span> / {alert.threshold}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
