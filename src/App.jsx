import { useState } from "react";
import NoPatientSelected from "./components/NoPatientSelected.jsx";
import PatientSidebar from "./components/PatientSidebar.jsx";
import SelectedPatient from "./components/SelectedPatient.jsx";
import AddNewPatient from "./components/AddNewPatient.jsx";

function App() {
  //undefined: No patient selected
  //null: New patient creation
  //value: patient selected
  const [patientState, setPatientState] = useState({
    selectedPatientId: undefined,
    patients: [],
  });

  function handleAddImmunizations(immData) {
    setPatientState((prevState) => {
      if (!prevState.selectedPatientId) {
        console.warn("No patient selected");
        return prevState;
      }

      const defaultFlags = {
        synagisIndicated: false,
        ppvIndicatedSingle: false,
        menBIndicatedHighRisk: false,
        ppvIndicated: false,
        menBIndicatedSingle: false,
        // ← add every flag key your app uses here
      };

      const updatedPatients = prevState.patients.map((patient) => {
        if (patient.id === prevState.selectedPatientId) {
          return {
            ...patient,
            flags: {
              ...defaultFlags, // start with defaults
              ...patient.flags, // keep any previous values
              ...immData.flags, // apply new values (override)
            },
            vaccines: immData.vaccines ? [...immData.vaccines] : [],
            // or to append instead:
            // vaccines: [...(patient.vaccines || []), ...(immData.vaccines || [])],
          };
        }
        return patient;
      });

      return {
        ...prevState,
        patients: updatedPatients,
      };
    });
  }

  function handleDeleteTask(id) {
    setPatientState((prevState) => {
      return {
        ...prevState,
        tasks: [...prevState.tasks.filter((task) => task.id !== id)],
      };
    });
  }

  function handleSelectPatient(id) {
    setPatientState((prevState) => {
      return {
        ...prevState,
        selectedPatientId: id,
      };
    });
  }

  function handleStartAddPatient() {
    setPatientState((prevState) => {
      return {
        ...prevState,
        selectedPatientId: null,
      };
    });
  }

  function handleCancelAddPatient() {
    setPatientState((prevState) => {
      return {
        ...prevState,
        selectedPatientId: undefined,
      };
    });
  }

  function handleAddPatient(patientData) {
    setPatientState((prevState) => {
      const patientId = Math.random();
      const newPatient = {
        ...patientData,
        id: patientId,
      };

      return {
        ...prevState,
        selectedPatientId: undefined,
        patients: [...prevState.patients, newPatient],
      };
    });
  }

  function handleDeletePatient() {
    setPatientState((prevState) => {
      return {
        ...prevState,
        selectedPatientId: undefined,
        //filter: should return true if an element should be kept
        //or false if it should be dropped, then this method will return
        //a brand new array that only contains elements that were not dropped
        patients: [
          ...prevState.patients.filter(
            (patient) => patient.id !== prevState.selectedPatientId,
          ),
        ],
      };
    });
  }

  const selectedPatient = patientState.patients.find(
    (patient) => patient.id === patientState.selectedPatientId,
  );

  let content = (
    <SelectedPatient
      patient={selectedPatient}
      onDeletePatient={handleDeletePatient}
      onAddImmu={handleAddImmunizations}
      onDeleteTask={handleDeleteTask}
    />
  );

  if (patientState.selectedPatientId === null) {
    content = (
      // <NewPatient onAdd={handleAddUser} onCancel={handleCancelAddUser} />
      <AddNewPatient
        onSavePatient={handleAddPatient}
        onCancelPatient={handleCancelAddPatient}
      />
    );
  } else if (patientState.selectedPatientId === undefined) {
    content = <NoPatientSelected onStartAddPatient={handleStartAddPatient} />;
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <PatientSidebar
        onStartAddPatient={handleStartAddPatient}
        patients={patientState.patients}
        onSelectPatient={handleSelectPatient}
        selectedPatienttId={patientState.selectedUserId}
      />
      {content}
    </main>
  );
}

export default App;
