import React, { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { validateURL, validateShortcode } from "../utils/validators";
import { logger } from "../utils/logger";

const URLForm = ({ setUrls }) => {
  const [inputs, setInputs] = useState([{ longUrl: "", validity: "", shortcode: "" }]);

  const handleChange = (index, field, value) => {
    const newInputs = [...inputs];
    newInputs[index][field] = value;
    setInputs(newInputs);
  };

  const addField = () => {
    if (inputs.length < 5) setInputs([...inputs, { longUrl: "", validity: "", shortcode: "" }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newUrls = [];

    for (let input of inputs) {
      if (!validateURL(input.longUrl)) {
        logger.error("Invalid URL", { url: input.longUrl });
        alert(`Invalid URL: ${input.longUrl}`);
        return;
      }

      if (input.shortcode && !validateShortcode(input.shortcode)) {
        logger.error("Invalid shortcode", { shortcode: input.shortcode });
        alert(`Invalid shortcode: ${input.shortcode}`);
        return;
      }

      const shortCode = input.shortcode || Math.random().toString(36).substring(2, 8);
      const validity = input.validity ? parseInt(input.validity) : 30;
      const expiry = new Date(Date.now() + validity * 60000).toISOString();

      const entry = {
        longUrl: input.longUrl,
        shortCode,
        shortUrl: `http://localhost:3000/${shortCode}`,
        expiry,
        created: new Date().toISOString(),
        clicks: []
      };

      newUrls.push(entry);
      logger.info("URL shortened", entry);
    }

    setUrls(prev => [...prev, ...newUrls]);
    localStorage.setItem("urls", JSON.stringify([...newUrls, ...(JSON.parse(localStorage.getItem("urls") || "[]"))]));
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {inputs.map((input, idx) => (
        <Box key={idx} sx={{ mb: 2 }}>
          <TextField
            label="Long URL"
            fullWidth
            margin="normal"
            value={input.longUrl}
            onChange={(e) => handleChange(idx, "longUrl", e.target.value)}
          />
          <TextField
            label="Validity (minutes)"
            type="number"
            fullWidth
            margin="normal"
            value={input.validity}
            onChange={(e) => handleChange(idx, "validity", e.target.value)}
          />
          <TextField
            label="Custom Shortcode"
            fullWidth
            margin="normal"
            value={input.shortcode}
            onChange={(e) => handleChange(idx, "shortcode", e.target.value)}
          />
        </Box>
      ))}
      <Button variant="outlined" onClick={addField}>Add Another URL</Button>
      <Button type="submit" variant="contained" sx={{ ml: 2 }}>Shorten</Button>
    </Box>
  );
};

export default URLForm;
