import { useContext } from "react";
import { DataContext } from "../context/DataContext";

import fieldIcon from "../assets/images/field-icon.png";
import regionIcon from "../assets/images/region-icon.png";
import { asList } from "../utils/renderUtils";

export function MarketCard({ market }) {
  const { userData, hasCompany, data, setUserData } = useContext(DataContext);

  function isIsMyCategory() {
    return (
      market.area.some((e) => (userData?.company?.area || []).includes(e)) &&
      market.region.some((e) => (userData?.company?.region || []).includes(e))
    );
  }

  function takeMarket() {
    if (
      !isIsMyCategory() ||
      userData.company.myMarkets.includes(market.id) ||
      market.averageCheckPercent > userData.company.myCompanyPart ||
      userData.company.balance - market.startSum < 0
    ) {
      return;
    }

    setUserData((prev) => ({
      ...prev,
      company: {
        ...prev.company,
        balance: prev.company.balance - market.monthPayment,
        monthCosts: prev.company.monthCosts + market.monthPayment,
        myMarkets: [...prev.company.myMarkets, market.id],
      },
    }));
  }

  return (
    <li className={`card-item ${isIsMyCategory() ? "myCategory" : ""}`}>
      <div className="card-row grid-2">
        <div className="icon-text">
          <img src={regionIcon} alt="Region" />
          <div>
            <span className="label">Ринок</span>
            {asList(market.region)}
          </div>
        </div>
        <div className="icon-text">
          <img src={fieldIcon} alt="Field" />
          <div>
            <span className="label">Сфера</span>
            {asList(market.area)}
          </div>
        </div>
      </div>
      <div className="card-row grid-2">
        <div className="stat-block">
          <h4 className="label">Місткість</h4>
          <p className="green">${market.budget}</p>
        </div>
        <div className="stat-block">
          <h4 className="label">Вхідний поріг</h4>
          <p className="green">${market.startSum}</p>
        </div>
        <div className="stat-block">
          <h4 className="label">Оплата/міс.</h4>
          <p className="green">${market.monthPayment}</p>
        </div>
        <div className="stat-block">
          <h4 className="label">Конкуренція</h4>
          <p className="green">висока</p>
        </div>
      </div>
      {userData && userData.company.myMarkets?.includes(market.id) ? (
        <button
          type="button"
          data-id="${market.id}"
          className="button no-active full-width market-button"
        >
          вже на ринку
        </button>
      ) : (
        <button
          type="button"
          className="button green-btn full-width market-button"
          disabled={!hasCompany}
          onClick={takeMarket}
        >
          увійти
        </button>
      )}
    </li>
  );
}
