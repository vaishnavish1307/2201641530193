import React from "react";
import { List, ListItem, ListItemText } from "@mui/material";

const UrlList = ({ urls }) => {
  return (
    <List>
      {urls.map((u) => (
        <ListItem key={u.id}>
          <ListItemText
            primary={`${u.shortUrl} → ${u.longUrl}`}
            secondary={`Expires: ${new Date(u.expiresAt).toLocaleString()}`}
          />
        </ListItem>
      ))}
    </List>
  );
};

export default UrlList;
