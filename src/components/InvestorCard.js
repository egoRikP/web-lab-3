import { DataContext } from "../context/DataContext.js";

import investorIcon from "../assets/images/investor-icon.png";

import { useContext } from "react";
import { asList } from "../utils/renderUtils";

export function InvestorCard({ investor }) {
  const { userData, isLoggedIn, hasCompany, setUserData } =
    useContext(DataContext);

  const isMatchingArea = userData?.company?.area?.some((area) =>
    investor.area.includes(area),
  );

  function addInvestor() {
    if (
      !isMatchingArea ||
      userData.company.investors.includes(investor.id) ||
      userData.company.myCompanyPart <= 50
    ) {
      return;
    }

    setUserData({
      ...userData,
      company: {
        ...userData.company,
        myCompanyPart:
          userData.company.myCompanyPart - investor.averageCheckPercent,
        balance: userData.company.balance + investor.check,
        investors: [...userData.company.investors, investor.id],
      },
    });
  }

  return (
    <li className={`investor-item ${isMatchingArea ? "myCategory" : ""}`}>
      <div className="investor-header">
        <img className="investor-icon" src={investorIcon} alt="Investor icon" />
        <p className="investor-name">{investor.title}</p>
      </div>
      <div className="investor-body">
        <div className="investor-check">
          <div className="investor-block-item">
            <h4>Чек</h4>
            <p>${investor.check}</p>
          </div>

          <div className="investor-block-item">
            <h4>Бюджет</h4>
            <p>${investor.budget}</p>
          </div>

          <div className="investor-block-item">
            <h4>Середній %</h4>
            <p>{investor.averageCheckPercent}%</p>
          </div>
        </div>

        <div className="investor-info">
          <div className="investor-block-item">
            <h4>Регіон</h4>
            {asList(investor.region)}
          </div>

          <div className="investor-block-item">
            <h4>Сфера</h4>
            {asList(investor.area)}
          </div>
        </div>
      </div>

      {!userData?.company.investors?.includes(investor.id) ? (
        <button
          className="button green investor-button"
          onClick={addInvestor}
          disabled={!hasCompany}
        >
          Запросити
        </button>
      ) : (
        <button className="button investor-button">Ви запросили</button>
      )}
    </li>
  );
}
