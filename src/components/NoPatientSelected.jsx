import noUsersImage from "../assets/no-users.png";
import Button from "./Button.jsx";

export default function NoPatientSelected({ onStartAddPatient }) {
  return (
    <div className="mt-20 flex flex-col items-center justify-center text-center px-6 py-12 bg-white rounded-xl shadow-sm border border-stone-200 max-w-md mx-auto">
      <div className="mb-6 p-4 bg-stone-100 rounded-full">
        <img
          src={noUsersImage}
          alt="No patients selected"
          className="w-20 h-20 object-contain opacity-80"
        />
      </div>

      <h2 className="text-2xl font-semibold text-stone-700 mb-3">
        No Patient Selected
      </h2>

      <p className="text-stone-500 mb-8 max-w-xs">
        Select an existing patient from the list or create a new one to get
        started.
      </p>

      <Button onClick={onStartAddPatient}>Create New Patient</Button>
    </div>
  );
}
