export default function ForecastDisplay() {
  // Demo data — grouped by column (vaccine family)
  const forecastColumns = [
    {
      title: "Hep B",
      entries: [
        "BEHIND: Hepatitis B",
        "Hep B dose 2",
        "-NA- .............................................",
      ],
    },
    {
      title: "Diph Tetanus Pert Hib",
      entries: [
        "-NA- .............................................",
        "BEHIND: DTaP",
      ],
    },
    {
      title: "Polio",
      entries: ["BEHIND: Polio ...................................", "-NA-"],
    },
    {
      title: "Pneumococcal",
      entries: [
        "-NA- .............................................",
        "09/15/25 PCV",
      ],
    },
    {
      title: "Meningococcal",
      entries: [
        "-NA- .............................................",
        "09/27/24 MEN ACWY",
      ],
    },
    {
      title: "Meningococcal B",
      entries: [
        "DUE: Meningococcal B",
        "BEHIND: MenB ....................................",
      ],
    },
    // ──────────────────────────────────────────────── second "row" of columns
    {
      title: "Hep A",
      entries: ["BEHIND: HepA ....................................", "-NA-"],
    },
    {
      title: "Td / Tdap Booster",
      entries: ["BEHIND: Td/Tdap Booster ....................."],
    },
    {
      title: "MMR",
      entries: ["BEHIND: MMR ....................................."],
    },
    {
      title: "Varicella",
      entries: ["BEHIND: Varicella ..............................."],
    },
    {
      title: "Meningococcal ACWY",
      entries: ["09/27/24 MEN ABCWY"],
    },
    {
      title: "Meningococcal B",
      entries: ["DUE: Meningococcal B"],
    },
    // Add more groups as needed (Rotavirus, Flu, etc.)
  ];

  return (
    <div className="space-y-8">
      {/* Main forecast grid – responsive columns */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 md:gap-6">
        {forecastColumns.map((column, idx) => (
          <div key={idx} className="min-w-[140px] flex flex-col">
            {/* Column header */}
            <div className="bg-stone-100 border border-stone-300 rounded-t-md px-3 py-2 text-xs font-semibold text-stone-700 text-center">
              {column.title}
            </div>

            {/* Stacked entries */}
            <div className="border border-stone-300 border-t-0 rounded-b-md bg-white overflow-hidden divide-y divide-stone-100">
              {column.entries.map((entry, entryIdx) => {
                let classes = "px-3 py-2.5 text-xs";

                if (entry.startsWith("BEHIND:")) {
                  classes += " bg-emerald-50 text-emerald-800 font-medium";
                } else if (entry.startsWith("DUE:")) {
                  classes += " bg-amber-50 text-amber-800";
                } else if (entry.includes("NA")) {
                  classes += " text-stone-400 italic";
                } else if (entry.includes("/")) {
                  // dates
                  classes += " bg-blue-50 text-blue-800";
                }

                return (
                  <div key={entryIdx} className={classes}>
                    {entry}
                  </div>
                );
              })}

              {/* Fill empty space if column is shorter */}
              {column.entries.length < 3 && (
                <div className="px-3 py-2.5 text-xs text-stone-300 italic">
                  ...
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm text-stone-600 pt-4 border-t border-stone-200">
        <div>
          <span className="font-medium">VacLogic+ ver. 1.14</span>
          <span className="ml-4 text-stone-500">
            4-day 'grace-period' enabled
          </span>
        </div>
        <div className="flex flex-wrap gap-5">
          <span>
            VFC eligible: <strong className="text-red-600">NO</strong>
          </span>
          <button className="text-blue-600 hover:underline">
            View Reg Consent
          </button>
          <button className="text-blue-600 hover:underline">
            View Plan - History
          </button>
        </div>
      </div>
    </div>
  );
}
