import React from "react";
import { loadUrls } from "../utils/storage";
import StatsTable from "../components/StatsTable";

const StatsPage = () => {
  const urls = loadUrls();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Statistics</h2>
      <StatsTable urls={urls} />
    </div>
  );
};

export default StatsPage;
