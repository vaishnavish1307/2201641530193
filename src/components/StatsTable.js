import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const StatsTable = ({ urls }) => {
  return (
    <div>
      {/* Summary Table */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Short URL</TableCell>
            <TableCell>Original URL</TableCell>
            <TableCell>Clicks</TableCell>
            <TableCell>Created</TableCell>
            <TableCell>Expires</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {urls.map((u) => (
            <TableRow key={u.id}>
              <TableCell>{u.shortUrl}</TableCell>
              <TableCell>{u.longUrl}</TableCell>
              <TableCell>{u.clicks.length}</TableCell>
              <TableCell>{new Date(u.createdAt).toLocaleString()}</TableCell>
              <TableCell>{new Date(u.expiresAt).toLocaleString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Detailed Click Logs */}
      <h3 style={{ marginTop: "30px" }}>Click Details</h3>

      {urls.map((u) => (
        <Accordion key={u.id} style={{ marginBottom: "10px" }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>
              {u.shortUrl} ({u.clicks.length} clicks)
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {u.clicks.length === 0 ? (
              <Typography>No clicks yet</Typography>
            ) : (
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Timestamp</TableCell>
                    <TableCell>Referrer</TableCell>
                    <TableCell>Location</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {u.clicks.map((click, i) => (
                    <TableRow key={i}>
                      <TableCell>{new Date(click.timestamp).toLocaleString()}</TableCell>
                      <TableCell>{click.source}</TableCell>
                      <TableCell>{click.location}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
};

export default StatsTable;
