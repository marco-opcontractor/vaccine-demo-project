import { useRef, useState } from "react";
import Input from "./Input.jsx";
import Modal from "./Modal.jsx";
import ImmunizationSection from "./ImmunizationSection"; // Import the new component

export default function NewPatient({ onAdd, onCancel }) {
  const modal = useRef();
  const [selectedGender, setSelectedGender] = useState(null);

  const firstName = useRef();
  const lastName = useRef();
  const birthDate = useRef();
  const evaluationDate = useRef();

  function handleSave() {
    const enteredFirstName = firstName.current.value;
    const enteredLastName = lastName.current.value;
    const enteredBirthDate = birthDate.current.value;
    const enteredEvaluationDate = evaluationDate.current.value;

    if (
      enteredFirstName.trim() === "" ||
      enteredLastName.trim() === "" ||
      !selectedGender ||
      enteredBirthDate.trim() === "" ||
      enteredEvaluationDate.trim() === ""
    ) {
      modal.current.open();
      return;
    }

    onAdd({
      firstName: enteredFirstName,
      lastName: enteredLastName,
      gender: selectedGender,
      birthDate: enteredBirthDate,
      evaluationDate: enteredEvaluationDate,
    });
  }

  return (
    <div className="w-[35rem] mt-16">
      <Modal ref={modal} buttonCaption="Okay">
        <h2 className="text-xl font-bold text-stone-700 my-4">Invalid Input</h2>
        <p className="text-stone-600 mb-4">
          Oops... looks like you forgot to enter a value.
        </p>
        <p className="text-stone-600 mb-4">
          Please make sure you provide a valid value for every input field.
        </p>
      </Modal>

      <div className="w-full max-w-4xl mt-8 bg-gray-50 p-6">
        {/* Demographics Header */}
        <h2 className="text-lg font-semibold text-gray-800 mb-6 pb-3 border-b border-gray-300">
          Demographics
        </h2>

        <div className="space-y-6">
          {/* First Name */}
          <div className="flex items-center gap-4">
            <label className="w-32 text-sm text-gray-700">First Name</label>
            <Input type="text" ref={firstName} className="flex-1" />
          </div>

          {/* Last Name */}
          <div className="flex items-center gap-4">
            <label className="w-32 text-sm text-gray-700">Last Name</label>
            <Input type="text" ref={lastName} className="flex-1" />
          </div>

          {/* Gender */}
          <div className="flex items-center gap-4">
            <label className="w-32 text-sm text-gray-700">Gender</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSelectedGender("Male")}
                className={`px-6 py-2 border rounded transition-colors ${
                  selectedGender === "Male"
                    ? "border-blue-500 bg-blue-50 text-blue-700 font-medium"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Male
              </button>
              <button
                type="button"
                onClick={() => setSelectedGender("Female")}
                className={`px-6 py-2 border rounded transition-colors ${
                  selectedGender === "Female"
                    ? "border-blue-500 bg-blue-50 text-blue-700 font-medium"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Female
              </button>
              <button
                type="button"
                onClick={() => setSelectedGender("Other")}
                className={`px-6 py-2 border rounded transition-colors ${
                  selectedGender === "Other"
                    ? "border-blue-500 bg-blue-50 text-blue-700 font-medium"
                    : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                Other
              </button>
            </div>
          </div>

          {/* Birth Date */}
          <div className="flex items-center gap-4">
            <label className="w-32 text-sm text-gray-700">Birth Date</label>
            <Input
              type="date"
              ref={birthDate}
              className="flex-1"
              placeholder="yyyymmdd"
            />
          </div>

          {/* Evaluation Date */}
          <div className="flex items-center gap-4">
            <label className="w-32 text-sm text-gray-700">
              Evaluation Date
            </label>
            <Input
              type="date"
              ref={evaluationDate}
              className="flex-1"
              placeholder="yyyymmdd"
            />
          </div>

          {/*Immunization Section*/}
          <h2 className="text-lg font-semibold text-gray-800 mb-6 pb-3 border-b border-gray-300">
            Immunization & Disease
          </h2>
          <ImmunizationSection />
        </div>

        {/* Action Buttons */}
        <menu className="flex items-center justify-end gap-4 mt-8">
          <li>
            <button
              onClick={onCancel}
              className="px-6 py-2 text-gray-700 hover:text-gray-900"
            >
              Cancel
            </button>
          </li>
          <li>
            <button
              className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950"
              onClick={handleSave}
            >
              Save
            </button>
          </li>
        </menu>
      </div>
    </div>
  );
}
