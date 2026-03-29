import { useContext } from "react";
import { DataContext } from "../context/DataContext";
import { asList } from "../utils/renderUtils";

export function MyInvestorRow({ investor }) {
  const { userData } = useContext(DataContext);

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
