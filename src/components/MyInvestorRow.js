import { useContext } from "react";
import { DataContext } from "../context/DataContext";

export function MyInvestorRow({ investor }) {
  const { userData } = useContext(DataContext);

  function asList(list) {
    return (
      <ul>
        {list.map((element, index) => (
          <li key={index}>{element}</li>
        ))}
      </ul>
    );
  }

  const shareValue =
    userData.company.balance * (investor.averageCheckPercent / 100);

  return (
    <tr>
      <td>{investor.title}</td>
      <td>{asList(investor.region)}</td>
      <td>{asList(investor.area)}</td>
      <td>{investor.averageCheckPercent}%</td>
      <td>${investor.check}</td>
      <td>${shareValue.toFixed(2)}</td>
    </tr>
  );
}
