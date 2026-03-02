import { useRef, useState } from "react";
import Modal from "./Modal.jsx";

export default function AddNewPatient({ onSavePatient, onCancelPatient }) {
  const modal = useRef();

  const firstName = useRef();
  const lastName = useRef();
  const [gender, setGender] = useState("Male");
  const birthDate = useRef();
  const evaluationDate = useRef();

  function handleReset() {
    firstName.current.value = "";
    lastName.current.value = "";
    setGender("Male");
    birthDate.current.value = "";
    evaluationDate.current.value = "";
  }

  function handleSave() {
    const enteredFirstName = firstName.current.value;
    const enteredLastName = lastName.current.value;
    const enteredBirthDate = birthDate.current.value;
    const enteredEvaluationDate = evaluationDate.current.value;

    if (
      enteredFirstName.trim() === "" ||
      enteredLastName.trim() === "" ||
      enteredBirthDate.trim() === "" ||
      enteredEvaluationDate.trim() === ""
    ) {
      // show modal
      modal.current.open();
      return;
    }

    onSavePatient({
      firstName: enteredFirstName,
      lastName: enteredLastName,
      gender,
      birthDate: enteredBirthDate,
      evaluationDate: enteredEvaluationDate,
    });
  }

  // Shared input style
  const inputClass =
    "w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 " +
    "placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 " +
    "focus:border-transparent bg-white";

  return (
    <>
      <Modal ref={modal} buttonCaption="Okay" title="Missing Information">
        <h2 className="text-xl font-bold text-stone-700 my-4">Invalid Input</h2>
        <p className="text-stone-600 mb-4">
          Oops... looks like you forgot to enter a value.
        </p>
        <p className="text-stone-600 mb-4">
          Please make sure you provide a valid value for every input field.
        </p>
      </Modal>
      <div className="min-h-screen bg-white">
        {/* ✅ Fluid container: full width on mobile, max-w-4xl on desktop */}
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Add New Patient
            </h1>
            <p className="text-gray-500 mt-1 text-sm">
              Enter patient demographics and immunization records
            </p>
          </div>

          {/* Demographics Section */}
          <div className="border border-gray-200 rounded-xl p-4 sm:p-6 mb-5">
            <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-5">
              Demographics
            </h2>

            {/* ✅ Stacks to 1 col on mobile, 2 cols on sm+ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  ref={firstName}
                  placeholder="Enter first name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  ref={lastName}
                  placeholder="Enter last name"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Gender — always 3 cols, works fine at any width */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gender
              </label>
              <div className="grid grid-cols-3 border border-gray-300 rounded-md overflow-hidden">
                {["Male", "Female", "Other"].map((g, i) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={[
                      "py-2 text-sm font-medium transition-colors",
                      gender === g
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-50",
                      i !== 0 ? "border-l border-gray-300" : "",
                    ].join(" ")}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* ✅ Stacks to 1 col on mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Birth Date
                </label>
                <input type="date" ref={birthDate} className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Evaluation Date
                </label>
                <input
                  type="date"
                  ref={evaluationDate}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* ✅ Footer: stacks vertically on mobile (Cancel below Save), row on sm+ */}
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
            <button
              type="button"
              onClick={onCancelPatient}
              className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 transition-colors duration-150"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 transition-colors duration-150"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="w-full sm:w-auto px-6 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-150 shadow-sm hover:shadow"
            >
              Save Patient
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
