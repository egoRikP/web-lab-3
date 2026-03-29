import { useContext } from "react";
import { DataContext } from "../context/DataContext";

import fieldIcon from "../assets/images/field-icon.png";
import regionIcon from "../assets/images/region-icon.png";

export function CompetitorCard({ competitor }) {
  const { data } = useContext(DataContext);

  function asList(list, limit) {
    return (
      <ul>
        {list.map((element, index) => (
          <li key={index}>{element}</li>
        ))}
      </ul>
    );
  }

  function getCompetitorShare() {
    let compStrength = competitor.empoyees + competitor.offices;

    let totalMarketStrength = data.users
      .filter((c) => c.company && Object.keys(c.company).length !== 0)
      .filter((c) => {
        let isSameArea = c.company.area?.some((a) =>
          competitor.area?.includes(a),
        );
        let isSameRegion = c.company.region?.some((r) =>
          competitor.region?.includes(r),
        );
        return isSameArea && isSameRegion;
      })
      .reduce((sum, c) => sum + (c.company.empoyees + c.company.offices), 0);

    return totalMarketStrength > 0
      ? +((compStrength / totalMarketStrength) * 100).toFixed(1)
      : 0;
  }

  return (
    <li className="card-item myItem">
      <div className="competitor-header">
        <div className="logo-box">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
              competitor.company.title,
            )}&background=random&size=80`}
            alt={`company ${competitor.company.title} avatar`}
          />
        </div>
        <h3 className="competitor-name">{competitor.company.title}</h3>
      </div>

      <div className="card-row grid-2">
        <div className="stat-block">
          <h4 className="label">Частка ринку</h4>
          <p className="green">{getCompetitorShare()}%</p>
        </div>
        <div className="stat-block">
          <h4 className="label">прибуток</h4>
          <p className="green">
            ${competitor.company.monthProfit - competitor.company.monthCosts}
          </p>
        </div>
        <div className="stat-block">
          <h4 className="label">працівників</h4>
          <p className="value">{competitor.company.empoyees}</p>
        </div>
        <div className="stat-block">
          <h4 className="label">дохід</h4>
          <p className="green">$3M</p>
        </div>
      </div>

      <div className="card-row grid-2">
        <div className="icon-text">
          <img src={regionIcon} alt="Region" />
          <div>
            <span className="label">Ринки</span>
            {asList(competitor.company.region)}
          </div>
        </div>
        <div className="icon-text">
          <img src={fieldIcon} alt="Field" />
          <div>
            <span className="label">Сфера</span>
            {asList(competitor.company.area)}
          </div>
        </div>
      </div>
    </li>
  );
}
