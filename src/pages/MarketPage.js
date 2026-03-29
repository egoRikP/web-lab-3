import "../assets/styles/MarketPage.css";
import { MarketCard } from "../components/MarketCard";

import { useContext } from "react";
import { DataContext } from "../context/DataContext";
import { CompetitorCard } from "../components/CompetitorCard";

import { useState } from "react";

import fieldIcon from "../assets/images/field-icon.png";

export function MarketPage() {
  const { data } = useContext(DataContext);

  const competitors = data?.users ?? [];

  const [activeFilter, setActiveFilter] = useState([]);

  const clearFilter = () => {
    setActiveFilter([]);
  };

  const toggleFilter = (value) => {
    setActiveFilter((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  };

  const filteredCompetitors = competitors.filter(
    (c) =>
      c.company &&
      Object.keys(c.company).length > 0 &&
      (activeFilter.length === 0 ||
        c.company.area?.some((a) => activeFilter.includes(a))),
  );

  return (
    <main className="wrapper">
      <section>
        <div className="dashboard-section">
          <h3 className="dashboard-title">Тренди</h3>
          <ul className="cards-list">
            <li className="card-item">
              <div className="card-row flex-between">
                <div className="icon-text">
                  <img src={fieldIcon} alt="Field" />
                  <div>
                    <span className="label">Сфера</span>
                    <p className="value">IT</p>
                  </div>
                </div>
                <div className="stat-block right-align">
                  <h4 className="label">Популярність</h4>
                  <p className="green">+5%</p>
                </div>
              </div>
              <div className="card-row grid-2">
                <div className="stat-block">
                  <h4 className="label">середній %</h4>
                  <p className="value">10%</p>
                </div>
                <div className="stat-block">
                  <h4 className="label">інвестиції</h4>
                  <p className="green">$50K</p>
                </div>
              </div>
            </li>

            <li className="card-item">
              <div className="card-row flex-between">
                <div className="icon-text">
                  <img src={fieldIcon} alt="Field" />
                  <div>
                    <span className="label">Сфера</span>
                    <p className="value">IT</p>
                  </div>
                </div>
                <div className="stat-block right-align">
                  <h4 className="label">Популярність</h4>
                  <p className="green">+5%</p>
                </div>
              </div>
              <div className="card-row grid-2">
                <div className="stat-block">
                  <h4 className="label">середній %</h4>
                  <p className="value">10%</p>
                </div>
                <div className="stat-block">
                  <h4 className="label">інвестиції</h4>
                  <p className="green">$50K</p>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div className="dashboard-section">
          <h3 className="dashboard-title">Ринки збуту</h3>
          <ul className="market-list cards-list" id="market-list">
            {data?.markets.map((market) => (
              <MarketCard className="" key={market.id} market={market} />
            ))}
          </ul>
        </div>

        <h3 className="dashboard-title">Конкуренти</h3>
        <div className="dashboard-section content">
          <div>
            <h3>Фільтр</h3>

            <ul className="filter-list">
              <button
                className={`button ${activeFilter.length > 0 ? "red" : ""}`}
                onClick={clearFilter}
              >
                Очистити
              </button>
              <hr />
              <h4>Сфера діяльності</h4>
              {data?.area.map((area) => (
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

          <div className="competitor-list-container">
            {filteredCompetitors.length === 0 ? (
              <p>Немає за фільтрами</p>
            ) : (
              <ul className="cards-list" id="competitor-list">
                {filteredCompetitors.map((competitor) => (
                  <CompetitorCard
                    key={competitor.email}
                    competitor={competitor}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
