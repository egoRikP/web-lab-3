import { useContext, useState } from "react";
import "../assets/styles/InvestorPage.css";

import { InvestorCard } from "../components/InvestorCard.js";
import { DataContext } from "../context/DataContext.js";

export function InvestorPage() {
  const { data, userData } = useContext(DataContext);

  const investors = data?.investors ?? [];
  const areas = data?.area ?? [];

  const [activeFilter, setActiveFilter] = useState([]);

  const toggleFilter = (value) => {
    setActiveFilter((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const filteredInvestors =
    activeFilter.length === 0
      ? investors
      : investors.filter((inv) =>
          inv.area?.some((a) => activeFilter.includes(a)),
        );

  return (
    <main className="wrapper">
      <section className="investors-section">
        <div className="content">
          <div className="filter-list-container">
            <h3>Фільтр</h3>
            <ul className="filter-list">
              {areas.map((area) => (
                <li key={area}>
                  <button
                    type="button"
                    className={`button ${activeFilter.includes(area) ? "green" : ""}`}
                    onClick={() => toggleFilter(area)}
                  >
                    {area}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="investor-list-container">
            <h3 className="investors-title">Інвестори</h3>
            <ul className="investor-list">
              {filteredInvestors.length === 0 ? (
                <p>Немає за фільтрами</p>
              ) : (
                filteredInvestors.map((investor) => (
                  <InvestorCard
                    key={investor.id}
                    investor={investor}
                    currentUser={userData}
                  />
                ))
              )}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
