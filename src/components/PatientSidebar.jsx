import Button from "./Button.jsx";

export default function PatientSidebar({
  onStartAddPatient,
  patients,
  onSelectPatient,
  selectedPatientId,
}) {
  return (
    <aside className="w-full md:w-80 lg:w-96 bg-white border-r border-stone-200 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-stone-200">
        <h2 className="text-xl font-semibold text-stone-800">Patients</h2>
        <p className="text-sm text-stone-500 mt-1">
          {patients.length} {patients.length === 1 ? "patient" : "patients"}
        </p>
      </div>

      {/* Add button */}
      <div className="p-6 border-b border-stone-200">
        <Button
          onClick={onStartAddPatient}
          className="w-full py-2.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          <span className="text-lg leading-none">+</span> Add New Patient
        </Button>
      </div>

      {/* Patient list */}
      <div className="flex-1 overflow-y-auto">
        {patients.length === 0 ? (
          <div className="h-full flex items-center justify-center text-stone-400 text-sm italic p-6">
            No patients yet
          </div>
        ) : (
          <ul className="divide-y divide-stone-100">
            {patients.map((patient) => {
              const isSelected = patient.id === selectedPatientId;
              return (
                <li key={patient.id}>
                  <button
                    onClick={() => onSelectPatient(patient.id)}
                    className={`
                      w-full text-left px-6 py-4 transition-colors
                      hover:bg-stone-50 focus:outline-none focus:bg-stone-100
                      ${
                        isSelected
                          ? "bg-blue-50 border-l-4 border-blue-600 text-blue-900 font-medium"
                          : "text-stone-700"
                      }
                    `}
                  >
                    <div className="flex flex-col">
                      <span className="font-medium">
                        {patient.firstName} {patient.lastName}
                      </span>
                      <span className="text-xs text-stone-500 mt-0.5">
                        Born: {patient.birthDate || "—"}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
