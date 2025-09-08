import React, { useState, useEffect } from "react";
import UrlForm from "../components/UrlForm";
import UrlList from "../components/UrlList";
import { saveUrls, loadUrls } from "../utils/storage";

const ShortenerPage = () => {
  const [urls, setUrls] = useState(loadUrls());

  const handleShorten = (shortUrl) => {
    const updated = [...urls, shortUrl];
    setUrls(updated);
    saveUrls(updated);
  };

  return (
    <div>
      <h2>URL Shortener</h2>
      <UrlForm onShorten={handleShorten} />
      <UrlList urls={urls} />
    </div>
  );
};

export default ShortenerPage;
