import React, { useState } from "react";
import { Container, Typography, Grid } from "@mui/material";
import URLForm from "../components/URLForm";
import URLList from "../components/URLList";

const ShortenerPage = () => {
  const [urls, setUrls] = useState([]);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <URLForm setUrls={setUrls} />
        </Grid>
        <Grid item xs={12}>
          <URLList urls={urls} />
        </Grid>
      </Grid>
    </Container>
  );
};

export default ShortenerPage;
