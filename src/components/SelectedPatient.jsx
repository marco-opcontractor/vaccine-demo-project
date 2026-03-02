import { useRef } from "react";
import Vaccines from "./Vaccines.jsx";
import Modal from "./Modal.jsx";
import ForecastDisplay from "./ForecastDisplay.jsx";

export default function SelectedPatient({
  patient,
  onDeletePatient,
  onAddImmu,
  onDeleteTask,
}) {
  const forecastModalRef = useRef();

  function formatDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  // Helper to show flags nicely (you can customize icons/colors)
  const renderFlags = () => {
    const flagEntries = Object.entries(patient.flags || {});

    if (flagEntries.length === 0) {
      return <p className="text-stone-400 italic">No flags set</p>;
    }

    return (
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-stone-700 mb-3">
          Immunization Flags
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {flagEntries.map(([key, value]) => (
            <div
              key={key}
              className={`p-3 rounded-md border text-sm flex items-center gap-2 ${
                value
                  ? "bg-green-50 border-green-200 text-green-800"
                  : "bg-gray-50 border-gray-200 text-gray-600 line-through opacity-70"
              }`}
            >
              <span className="font-medium">
                {key
                  .replace(/([A-Z])/g, " $1") // camelCase → Title Case
                  .replace(/^./, (str) => str.toUpperCase())}
              </span>
              <span className="ml-auto font-semibold">
                {value ? "Yes" : "No"}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Helper to show vaccines list
  const renderVaccines = () => {
    if (!patient.vaccines?.length) {
      return (
        <p className="text-stone-400 italic mt-4">No vaccines recorded yet</p>
      );
    }

    return (
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-stone-700 mb-3">
          Vaccines Administered
        </h3>
        <ul className="divide-y divide-stone-200">
          {patient.vaccines.map((vax, index) => (
            <li
              key={index}
              className="py-3 flex justify-between items-center text-sm"
            >
              <div>
                <span className="font-medium text-stone-800">
                  {vax.vaccine}
                </span>
              </div>
              <div className="text-stone-500">{formatDate(vax.date)}</div>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const handleForecast = () => {
    forecastModalRef.current.open();
  };

  return (
    <>
      <Modal
        ref={forecastModalRef}
        buttonCaption="Close"
        title="Immunization Forecast"
      >
        <div className="min-w-[720px] max-w-4xl mx-auto py-2">
          <h2 className="text-xl font-semibold text-stone-800 mb-5">
            Forecast – {patient.firstName} {patient.lastName}
          </h2>

          <ForecastDisplay />
        </div>
      </Modal>
      <div className="w-[35rem] mt-16">
        <header className="px-6 pt-6 pb-5 border-b border-stone-200 bg-white">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
            {/* Patient name & basic info */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold text-stone-800 tracking-tight">
                {patient.firstName} {patient.lastName}
              </h1>

              <div className="mt-3 space-y-1.5 text-sm">
                <div className="flex items-center gap-2 text-stone-600">
                  <span className="font-medium text-stone-500 min-w-[110px]">
                    Birth date:
                  </span>
                  <span>{formatDate(patient.birthDate) || "—"}</span>
                </div>

                <div className="flex items-center gap-2 text-stone-600">
                  <span className="font-medium text-stone-500 min-w-[110px]">
                    Evaluation date:
                  </span>
                  <span>{formatDate(patient.evaluationDate) || "—"}</span>
                </div>

                {/* Optional: add gender or other quick facts here */}
                {patient.gender && (
                  <div className="flex items-center gap-2 text-stone-600">
                    <span className="font-medium text-stone-500 min-w-[110px]">
                      Gender:
                    </span>
                    <span>{patient.gender}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3 sm:gap-4 self-start sm:self-center">
              <button
                type="button"
                onClick={handleForecast}
                className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-md transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-1"
              >
                Forecast
              </button>

              <button
                type="button"
                onClick={onDeletePatient}
                className="
          px-4 py-2 text-sm font-medium 
          text-red-700 bg-red-50 hover:bg-red-100 
          border border-red-200 rounded-md 
          transition-colors duration-150
          focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-1
        "
              >
                Delete Patient
              </button>
            </div>
          </div>
        </header>

        <main className="px-6 py-6">
          {/* Immunization section – always visible after save */}
          {renderFlags()}
          {renderVaccines()}

          {/* Form to add/edit immunizations – shown always or conditionally */}
          <div className="mt-10 pt-6 border-t border-stone-200">
            <h3 className="text-lg font-semibold text-stone-700 mb-4">
              Update Immunizations
            </h3>
            <Vaccines
              // Pass current values so the form can be pre-filled for editing
              initialFlags={patient.flags || {}}
              initialVaccines={patient.vaccines || []}
              onSave={onAddImmu}
            />
          </div>
        </main>
      </div>
    </>
  );
}
