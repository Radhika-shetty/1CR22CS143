import React, { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import StatsTable from "../components/StatsTable";

const StatsPage = () => {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("urls") || "[]");
    setUrls(saved);
  }, []);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Statistics</Typography>
      <StatsTable urls={urls} />
    </Container>
  );
};

export default StatsPage;
