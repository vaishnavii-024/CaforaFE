import React, { useState } from "react";
import { Box, Typography, TextField, MenuItem, Button } from "@mui/material";
import { FaArrowLeft, FaPlus } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const AddCafe = () => {
  const navigate = useNavigate();

  const [cafeDetails, setCafeDetails] = useState({
    name: "",
    location: "",
    category: "",
    price: "",
    description: "",
    image: "",
  });

  const handleSubmit = async () => {
    if (
      cafeDetails.name === "" ||
      cafeDetails.location === "" ||
      cafeDetails.category === "" ||
      cafeDetails.price === "" ||
      cafeDetails.description === "" ||
      cafeDetails.image === ""
    ) {
      toast.error("Please fill all fields");
    } else {
      try {
        let apiResponse = await axios.post(
          "https://caforabe.onrender.com/cafes",
          cafeDetails,
        );

        if (apiResponse.status == 201) {
          toast.success("Cafe added Successfully");
          navigate("/manage");
        } else {
          toast.error("Failed to add Cafe");
        }
      } catch (error) {
        console.log(error);
        toast.error("API call failed");
      }
    }
  };

  const focusStyle = {
    background: "rgba(255,255,255,0.7)",
    borderRadius: "12px",
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "#eadfd1",
    },
    "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "#79563f",
    },
    "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#79563f",
      borderWidth: "2px",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#79563f",
    },
  };

  const menuStyle = {
    color: "#79563f",
    "&:hover": {
      backgroundColor: "#f2e8dc",
    },
    "&.Mui-selected": {
      backgroundColor: "#f7eee4",
    },
    "&.Mui-selected:hover": {
      backgroundColor: "#f2e8dc",
    },
  };

  return (
    <Box
      className="min-h-screen px-16 py-12"
      sx={{
        background:
          "linear-gradient(120deg, #fffdf9 0%, #fbf6ef 50%, #fffaf4 100%)",
      }}
    >
      <Button
        component={Link}
        to="/manage"
        startIcon={<FaArrowLeft />}
        sx={{
          color: "#79563f",
          textTransform: "none",
          mb: 4,
          "&:hover": {
            background: "transparent",
            color: "#b18a6a",
          },
        }}
      >
        Back to Manage Cafes
      </Button>

      <Box className="text-center mb-10">
        <Typography
          sx={{
            color: "#a17b5d",
            fontSize: "13px",
            fontWeight: "bold",
            letterSpacing: "2px",
          }}
        >
          GROW YOUR COLLECTION
        </Typography>

        <Typography
          sx={{
            color: "#38291f",
            fontSize: "38px",
            fontWeight: "bold",
            fontFamily: "Georgia",
            mt: 1,
          }}
        >
          Add a New Cafe
        </Typography>

        <Typography
          sx={{
            color: "#98765d",
            fontSize: "15px",
            mt: 1,
          }}
        >
          Add a beautiful new spot to your Cafora collection.
        </Typography>
      </Box>

      <Box
        className="max-w-4xl mx-auto p-10 rounded-3xl"
        sx={{
          background: "#fffaf4",
          border: "1px solid #eadfd1",
          boxShadow: "0 12px 35px rgba(121,86,63,0.08)",
        }}
      >
        <Typography
          sx={{
            color: "#38291f",
            fontSize: "22px",
            fontWeight: "bold",
            fontFamily: "Georgia",
            mb: 1,
          }}
        >
          Cafe Information
        </Typography>

        <Typography
          sx={{
            color: "#98765d",
            fontSize: "14px",
            mb: 4,
          }}
        >
          Enter the details of the cafe below.
        </Typography>

        <Box className="grid grid-cols-2 gap-6">
          <TextField
            value={cafeDetails.name}
            onChange={(e) =>
              setCafeDetails({ ...cafeDetails, name: e.target.value })
            }
            fullWidth
            label="Cafe Name"
            placeholder="Enter cafe name"
            sx={focusStyle}
          />

          <TextField
            value={cafeDetails.location}
            onChange={(e) =>
              setCafeDetails({ ...cafeDetails, location: e.target.value })
            }
            fullWidth
            label="Location"
            placeholder="Enter cafe location"
            sx={focusStyle}
          />

          <TextField
            value={cafeDetails.category}
            onChange={(e) =>
              setCafeDetails({ ...cafeDetails, category: e.target.value })
            }
            fullWidth
            select
            label="Cafe Category"
            sx={focusStyle}
          >
            <MenuItem value="Cozy Cafe" sx={menuStyle}>
              Cozy Cafe
            </MenuItem>
            <MenuItem value="Aesthetic Cafe" sx={menuStyle}>
              Aesthetic Cafe
            </MenuItem>
            <MenuItem value="Modern Cafe" sx={menuStyle}>
              Modern Cafe
            </MenuItem>
            <MenuItem value="Luxury Cafe" sx={menuStyle}>
              Luxury Cafe
            </MenuItem>
          </TextField>

          <TextField
            value={cafeDetails.price}
            onChange={(e) =>
              setCafeDetails({ ...cafeDetails, price: e.target.value })
            }
            fullWidth
            select
            label="Price Range"
            sx={focusStyle}
          >
            <MenuItem value="₹100 - ₹300" sx={menuStyle}>
              Budget (₹100 - ₹300)
            </MenuItem>
            <MenuItem value="₹300 - ₹700" sx={menuStyle}>
              Moderate (₹300 - ₹700)
            </MenuItem>
            <MenuItem value="₹700 - ₹1500" sx={menuStyle}>
              Premium (₹700 - ₹1500)
            </MenuItem>
          </TextField>

          <Box className="col-span-2">
            <TextField
              value={cafeDetails.description}
              onChange={(e) =>
                setCafeDetails({
                  ...cafeDetails,
                  description: e.target.value,
                })
              }
              fullWidth
              multiline
              rows={4}
              label="Cafe Description"
              placeholder="Write something about this cafe..."
              sx={focusStyle}
            />
          </Box>

          <Box className="col-span-2">
            <TextField
              value={cafeDetails.image}
              onChange={(e) =>
                setCafeDetails({ ...cafeDetails, image: e.target.value })
              }
              fullWidth
              label="Cafe Image URL"
              placeholder="Paste cafe image URL"
              sx={focusStyle}
            />
          </Box>
        </Box>

        <Box className="flex justify-end gap-4 mt-8">
          <Button
            component={Link}
            to="/manage"
            sx={{
              color: "#79563f",
              border: "1px solid #d8c4b1",
              px: 4,
              py: 1.4,
              borderRadius: "25px",
              textTransform: "none",
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={handleSubmit}
            startIcon={<FaPlus />}
            sx={{
              background: "linear-gradient(90deg, #79563f, #b18a6a)",
              color: "white",
              px: 4,
              py: 1.4,
              borderRadius: "25px",
              textTransform: "none",
              "&:hover": {
                background: "#38291f",
              },
            }}
          >
            Save Cafe
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default AddCafe;
