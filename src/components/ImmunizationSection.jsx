import { useState } from "react";

function ImmunizationSection() {
  const [immunizations, setImmunizations] = useState([]);

  const handleAddImmunization = () => {
    setImmunizations([...immunizations, { type: "", code: "", date: "" }]);
  };

  const handleRemoveImmunization = (index) => {
    const newImmunizations = [...immunizations];
    newImmunizations.splice(index, 1);
    setImmunizations(newImmunizations);
  };

  const handleImmunizationChange = (index, field, value) => {
    const newImmunizations = [...immunizations];
    newImmunizations[index][field] = value;
    setImmunizations(newImmunizations);
  };

  return (
    <div className="mt-8">
      {immunizations.length === 0 ? (
        <div className="flex items-center justify-between mb-4">
          <div className="w-32">Type</div>
          <div className="w-32">Code</div>
          <div className="w-32">Date</div>
          <div className="px-6 py-3">Delete</div>
        </div>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="px-6 py-3 bg-gray-100 text-left">Type</th>
              <th className="px-6 py-3 bg-gray-100 text-left">Code</th>
              <th className="px-6 py-3 bg-gray-100 text-left">Date</th>
              <th className="px-6 py-3 bg-gray-100 text-right">Delete</th>
            </tr>
          </thead>
          <tbody>
            {immunizations.map((immunization, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="px-6 py-3">
                  <div className="space-y-2">
                    <input
                      type="radio"
                      name={`type-${index}`}
                      value="IZ"
                      checked={immunization.type === "IZ"}
                      onChange={(e) =>
                        handleImmunizationChange(index, "type", "IZ")
                      }
                      className="mr-2 h-4 w-4"
                    />
                    <span className="text-sm mr-4">IZ</span>
                    <input
                      type="radio"
                      name={`type-${index}`}
                      value="Disease"
                      checked={immunization.type === "Disease"}
                      onChange={(e) =>
                        handleImmunizationChange(index, "type", "Disease")
                      }
                      className="mr-2 h-4 w-4"
                    />
                    <span className="text-sm">Disease</span>
                  </div>
                </td>
                <td className="px-6 py-3">
                  <select
                    className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-blue-500"
                    value={immunization.code}
                    onChange={(e) =>
                      handleImmunizationChange(index, "code", e.target.value)
                    }
                  >
                    <option value="" disabled>
                      Choose one...
                    </option>
                    <option value="119: rotavirus, monovalent">
                      119: rotavirus, monovalent
                    </option>
                    <option value="122: rotavirus NOS">
                      122: rotavirus NOS
                    </option>
                    <option value="32: meningococcal MPSV4">
                      32: meningococcal MPSV4
                    </option>
                    <option value="103: meningococcal C conjugate">
                      103: meningococcal C conjugate
                    </option>
                    <option value="108: meningococcal NOS">
                      108: meningococcal NOS
                    </option>
                    <option value="114: meningococcal MCV4P">
                      114: meningococcal MCV4P
                    </option>
                    <option value="136: meningococcal MCV40">
                      136: meningococcal MCV40
                    </option>
                    <option value="147: meningococcal MCV4 NOS">
                      147: meningococcal MCV4 NOS
                    </option>
                    <option value="148: meningococcal C/Y-HIIB PRP">
                      148: meningococcal C/Y-HIIB PRP
                    </option>
                    <option value="203: meningococcal MenACWY-TT">
                      203: meningococcal MenACWY-TT
                    </option>
                    <option value="316: Meningococcal polysaccharide (MenACWY-TT conjugate), (MenB), PF">
                      316: Meningococcal polysaccharide (MenACWY-TT conjugate),
                      (MenB), PF
                    </option>
                    <option value="328: Meningococcal MenABCWY (Pennenvy)">
                      328: Meningococcal MenABCWY (Pennenvy)
                    </option>
                  </select>
                </td>
                <td className="px-6 py-3">
                  <input
                    type="date"
                    className="w-full"
                    value={immunization.date}
                    onChange={(e) =>
                      handleImmunizationChange(index, "date", e.target.value)
                    }
                  />
                </td>
                <td className="px-6 py-3 text-right">
                  <button
                    onClick={() => handleRemoveImmunization(index)}
                    className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
                  >
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4"
        onClick={handleAddImmunization}
      >
        Add Row
      </button>
    </div>
  );
}

export default ImmunizationSection;
