import { useState } from "react";

const total = (counts) => counts.reduce((sum, n) => sum + n, 0);

export default function CohortFigure({ cohorts }) {
  const [age, setAge] = useState(true);
  const [female, setFemale] = useState(true);
  const selected = age
    ? (female ? cohorts.both : cohorts.age)
    : (female ? cohorts.female : cohorts.all);
  const baseline = cohorts.all.counts;
  const max = Math.max(...baseline);

  return (
    <figure className="cohort-figure mono" aria-label="Synthetic cohort by case year">
      <div className="cohort-controls">
        <label>
          <input type="checkbox" checked={age} onChange={(e) => setAge(e.target.checked)} />
          Age 81–89
        </label>
        <label>
          <input type="checkbox" checked={female} onChange={(e) => setFemale(e.target.checked)} />
          Female
        </label>
        <output aria-live="polite">
          {total(selected.counts)} of {total(baseline)} records
        </output>
      </div>
      <table aria-label="Matching records and total records by case year">
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th aria-hidden="true" />
            <th scope="col">Matched</th>
            <th scope="col">All</th>
          </tr>
        </thead>
        <tbody>
          {selected.counts.map((count, i) => (
            <tr key={i}>
              <th scope="row">{2014 + i}</th>
              <td aria-hidden="true">
                <div className="cohort-bar" style={{ width: (baseline[i] / max) * 100 + "%" }}>
                  <div style={{ width: (count / baseline[i]) * 100 + "%" }} />
                </div>
              </td>
              <td>{count}</td>
              <td>{baseline[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>
        <span>2014–2023 · Synthetic records</span>
        <a href={selected.url} download>Download selected CSV</a>
      </figcaption>
    </figure>
  );
}
