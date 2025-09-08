import React, { useState } from "react";
import { TextField, Button, Grid } from "@mui/material";
import { isValidUrl, generateShortCode } from "../utils/urlUtils";
import { useLogger } from "../hooks/useLogger";

const UrlForm = ({ onShorten }) => {
  const [longUrl, setLongUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [shortCode, setShortCode] = useState("");
  const { log } = useLogger();

  const handleSubmit = () => {
    if (!isValidUrl(longUrl)) {
      log("error", "component", "Invalid URL entered");
      alert("Invalid URL");
      return;
    }

    const finalCode = shortCode || generateShortCode();
    const expiry = validity ? parseInt(validity, 10) : 30;

    const shortUrl = {
      id: finalCode,
      longUrl,
      shortUrl: `${window.location.origin}/${finalCode}`,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + expiry * 60000).toISOString(),
      clicks: [],
    };

    log("info", "component", `Shortened URL created: ${shortUrl.shortUrl}`);
    onShorten(shortUrl);

    setLongUrl("");
    setValidity("");
    setShortCode("");
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12}>
        <TextField
          label="Enter URL"
          fullWidth
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
        />
      </Grid>
      <Grid item xs={6}>
        <TextField
          label="Validity (minutes)"
          fullWidth
          value={validity}
          onChange={(e) => setValidity(e.target.value)}
        />
      </Grid>
      <Grid item xs={6}>
        <TextField
          label="Custom Shortcode"
          fullWidth
          value={shortCode}
          onChange={(e) => setShortCode(e.target.value)}
        />
      </Grid>
      <Grid item xs={12}>
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Shorten URL
        </Button>
      </Grid>
    </Grid>
  );
};

export default UrlForm;
