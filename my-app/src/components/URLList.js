import React from "react";
import { List, ListItem, ListItemText } from "@mui/material";

const URLList = ({ urls }) => {
  return (
    <List>
      {urls.map((url, idx) => (
        <ListItem key={idx}>
          <ListItemText
            primary={`${url.shortUrl} (expires: ${url.expiry})`}
            secondary={`Original: ${url.longUrl}`}
          />
        </ListItem>
      ))}
    </List>
  );
};

export default URLList;
