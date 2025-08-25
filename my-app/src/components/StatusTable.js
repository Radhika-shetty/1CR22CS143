import React from "react";
import { Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

const StatsTable = ({ urls }) => {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Short URL</TableCell>
          <TableCell>Original URL</TableCell>
          <TableCell>Created</TableCell>
          <TableCell>Expiry</TableCell>
          <TableCell>Total Clicks</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {urls.map((url, idx) => (
          <TableRow key={idx}>
            <TableCell>{url.shortUrl}</TableCell>
            <TableCell>{url.longUrl}</TableCell>
            <TableCell>{url.created}</TableCell>
            <TableCell>{url.expiry}</TableCell>
            <TableCell>{url.clicks.length}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default StatsTable;
