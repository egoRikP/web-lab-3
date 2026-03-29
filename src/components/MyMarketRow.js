import { DataContext } from "../context/DataContext";
import { useContext } from "react";

export function MyMarketRow({ market }) {
  const { data, userData, setUserData } = useContext(DataContext);

  function asList(list) {
    return (
      <ul>
        {list.map((element, index) => (
          <li key={index}>{element}</li>
        ))}
      </ul>
    );
  }

  function getValidCompetitors() {
    return data.users.filter(
      (c) => c !== userData && c.company && Object.keys(c.company).length > 0,
    );
  }

  function getMyMarketShare(marketIndex) {
    let myStrength = userData.company.empoyees + userData.company.offices;
    let competitorsStrength = getValidCompetitors()
      .filter((c) => c.company.myMarkets?.includes(marketIndex))
      .reduce((sum, c) => sum + (c.company.empoyees + c.company.offices), 0);

    let totalStrength = myStrength + competitorsStrength;
    return totalStrength > 0
      ? ((myStrength / totalStrength) * 100).toFixed(1)
      : 100;
  }

  const share = getMyMarketShare(market.id);

  function leaveMarket() {
    if (!userData) return;

    const newMyMarkets = userData.company.myMarkets.filter(
      (id) => id !== market.id,
    );

    const targetMarket = data.markets.find((m) => m.id === market.id);

    setUserData((prev) => ({
      ...prev,
      company: {
        ...prev.company,
        myMarkets: newMyMarkets,
        monthCosts: prev.company.monthCosts - (targetMarket?.monthPayment || 0),
      },
    }));
  }

  return (
    <tr>
      <td>{asList(market.region)}</td>
      <td>{asList(market.area)}</td>
      <td>{share}%</td>
      <td>${market.budget}</td>
      <td>${market.monthPayment}</td>
      <td>${market.startSum}</td>
      <td>${market.startSum}</td>
      <td>
        <button
          data-id="${id}"
          type="button"
          className="button red leave-market-button"
          onClick={leaveMarket}
        >
          вийти з ринку
        </button>
      </td>
    </tr>
  );
}
