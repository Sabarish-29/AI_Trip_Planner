
import React, { useState } from "react";
import { Box, Button, TextField, Typography, Drawer, List, ListItem, ListItemIcon, ListItemText, Divider, AppBar, Toolbar, IconButton, CssBaseline, Paper, CircularProgress } from "@mui/material";
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
import HotelIcon from '@mui/icons-material/Hotel';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import MenuIcon from '@mui/icons-material/Menu';
import { motion } from "framer-motion";

function App() {
  const drawerWidth = 220;
  const [userInput, setUserInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError("");
      if (!userInput.trim()) {
        setError("Please enter your travel query.");
        return;
      }
      setLoading(true);
      setResponse("");
      try {
        const res = await fetch("http://localhost:8000/query", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: userInput }),
        });
        const data = await res.json();
        setResponse(data.answer || data.error || "No answer returned.");
        setHistory([{ query: userInput, result: data.answer || "" }, ...history]);
      } catch (err) {
        setResponse("Error: " + err.message);
      }
      setLoading(false);
    };

    const icons = [<FlightTakeoffIcon />, <BeachAccessIcon />, <HotelIcon />, <RestaurantIcon />, <DirectionsBusIcon />];

    return (
      <Box sx={{ display: "flex", minHeight: "100vh", background: "#f0f4fa" }}>
        <CssBaseline />
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, background: "#1976d2" }}>
          <Toolbar>
            <IconButton color="inherit" edge="start" onClick={() => setSidebarOpen(true)} sx={{ mr: 2 }}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div">
              AI Trip Planner Agent
            </Typography>
          </Toolbar>
        </AppBar>
        <Drawer
          variant="temporary"
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              background: '#e3eafc',
            },
          }}
        >
          <Toolbar />
          <Box sx={{ overflow: 'auto' }}>
            <List>
              {["Destinations", "Beaches", "Hotels", "Restaurants", "Transport"].map((text, index) => (
                <ListItem button key={text}>
                  <ListItemIcon>{icons[index]}</ListItemIcon>
                  <ListItemText primary={text} />
                </ListItem>
              ))}
            </List>
            <Divider />
            <List>
              <ListItem>
                <ListItemText primary="Recent Queries" />
              </ListItem>
              {history.slice(0, 5).map((item, idx) => (
                <ListItem button key={idx} onClick={() => { setUserInput(item.query); setResponse(item.result); setSidebarOpen(false); }}>
                  <ListItemText primary={item.query} />
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>
        <Box component="main" sx={{ flexGrow: 1, p: 3, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <Toolbar />
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ width: "100%", maxWidth: 600 }}>
            <Paper elevation={4} sx={{ borderRadius: 4, p: 4, mb: 2 }}>
              <Typography variant="h4" align="center" color="primary" gutterBottom>
                🌍 Travel Planner Agent
              </Typography>
              <Typography align="center" color="text.secondary" sx={{ mb: 2 }}>
                Get a complete, AI-powered travel plan for any destination!
              </Typography>
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <TextField
                  label="Your Travel Query"
                  variant="outlined"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="e.g. Plan a trip to Goa for 5 days"
                  autoFocus
                  error={!!error}
                  helperText={error}
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                  disabled={loading}
                  sx={{ borderRadius: 2, fontWeight: "bold" }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : "Get Travel Plan"}
                </Button>
              </form>
              {response && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <Box sx={{ mt: 4 }}>
                    <Typography variant="h6" color="primary" gutterBottom>
                      AI Travel Plan
                    </Typography>
                    <Paper sx={{ background: "#f4f4f4", p: 2, borderRadius: 2, whiteSpace: "pre-wrap", fontSize: 15, color: "#333" }}>
                      {response}
                    </Paper>
                  </Box>
                </motion.div>
              )}
            </Paper>
          </motion.div>
          <footer style={{ marginTop: 32, color: "#888", fontSize: 13 }}>
            &copy; {new Date().getFullYear()} Sabarish S. All rights reserved.
          </footer>
        </Box>
      </Box>
    );
  }

  export default App;