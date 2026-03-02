import { useState, useEffect } from "react";

export default function Vaccines({ initialFlags, initialVaccines, onSave }) {
  const defaultFlags = {
    synagisIndicated: false,
    ppvIndicatedSingle: false,
    menBIndicatedHighRisk: false,
    ppvIndicated: false,
    menBIndicatedSingle: false,
    // ← we add every flag key here we need to support
  };

  const [flags, setFlags] = useState(
    Object.keys(initialFlags || {}).length > 0 ? initialFlags : defaultFlags,
  );
  const [vaccines, setVaccines] = useState(initialVaccines || []);

  // Reset when patient / initial values change
  useEffect(() => {
    setFlags(
      Object.keys(initialFlags || {}).length > 0 ? initialFlags : defaultFlags,
    );
    setVaccines(initialVaccines || []);
  }, [initialFlags, initialVaccines]);
  // ────────────────────────────────────────────────
  // Flag toggle
  const handleFlagChange = (key) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // ────────────────────────────────────────────────
  // Vaccine management
  const [selectedVaccine, setSelectedVaccine] = useState("");
  const [vaccineDate, setVaccineDate] = useState("");

  const handleAddVaccine = () => {
    if (!selectedVaccine || !vaccineDate) return;

    setVaccines((prev) => [
      ...prev,
      { vaccine: selectedVaccine, date: vaccineDate },
    ]);

    setSelectedVaccine("");
    setVaccineDate("");
  };

  const handleRemoveVaccine = (index) => {
    setVaccines((prev) => prev.filter((_, i) => i !== index));
  };

  // ────────────────────────────────────────────────
  // Save everything to parent
  const handleSave = () => {
    onSave({ flags, vaccines });
    // You can add toast / success message here if you want
  };

  return (
    <div className="space-y-8">
      {/* Flags – checkboxes */}
      <div>
        <h4 className="text-base font-medium text-stone-700 mb-3">
          Immunization Indications
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Object.entries(flags).map(([key, checked]) => (
            <label key={key} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => handleFlagChange(key)}
                className="w-4 h-4 rounded border-stone-300 text-blue-600"
              />
              <span className="text-sm text-stone-700">
                {key
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, (s) => s.toUpperCase())}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Vaccines list + add form */}
      <div>
        <h4 className="text-base font-medium text-stone-700 mb-3">Vaccines</h4>

        {/* Current list */}
        {vaccines.length > 0 ? (
          <ul className="space-y-2 mb-6">
            {vaccines.map((v, idx) => (
              <li
                key={idx}
                className="flex justify-between items-center py-2 px-3 bg-stone-50 rounded border border-stone-200 text-sm"
              >
                <span className="font-medium">{v.vaccine}</span>
                <div className="flex items-center gap-4">
                  <span className="text-stone-600">{v.date}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveVaccine(idx)}
                    className="text-red-600 hover:text-red-800 text-xs"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-stone-400 italic mb-6">No vaccines added yet</p>
        )}

        {/* Add new vaccine */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm text-stone-600 mb-1">Vaccine</label>
            <select
              value={selectedVaccine}
              onChange={(e) => setSelectedVaccine(e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 rounded-md"
            >
              <option value="">Select vaccine...</option>
              <option>Hepatitis A</option>
              <option>Hepatitis B</option>
              <option>HPV</option>
              <option>BCG</option>
              <option>Pentavalent</option>
              {/* ← add all the vaccines you actually use */}
            </select>
          </div>

          <div>
            <label className="block text-sm text-stone-600 mb-1">Date</label>
            <input
              type="date"
              value={vaccineDate}
              onChange={(e) => setVaccineDate(e.target.value)}
              className="w-full px-3 py-2 border border-stone-300 rounded-md"
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={handleAddVaccine}
              className="w-full sm:w-auto px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!selectedVaccine || !vaccineDate}
            >
              Add Vaccine
            </button>
          </div>
        </div>
      </div>

      {/* Save button */}
      <div className="mt-8 flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700"
        >
          Save Immunizations
        </button>
      </div>
    </div>
  );
}
