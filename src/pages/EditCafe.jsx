import React, { useEffect, useState } from "react";
import { Box, Typography, TextField, Button, MenuItem } from "@mui/material";
import { FaArrowLeft, FaSave } from "react-icons/fa";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const EditCafe = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cafeDetails, setCafeDetails] = useState({
    name: "",
    location: "",
    category: "",
    price: "",
    description: "",
    image: "",
  });

  const focusStyle = {
    "& .MuiOutlinedInput-root.Mui-focused fieldset": {
      borderColor: "#79563f",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#79563f",
    },
  };

  const getCafeData = async () => {
    try {
      let apiResponse = await axios.get(`https://caforabe.onrender.com/cafes/${id}`);
      console.log(apiResponse.data);

      setCafeDetails(apiResponse.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch cafe details");
    }
  };

  const handleUpdate = async () => {
    try {
      let apiResponse = await axios.put(
        `https://caforabe.onrender.com/cafes/${id}`,
        cafeDetails,
      );

      if (apiResponse.status == 200) {
        toast.success("Cafe updated successfully!");
        navigate("/manage");
      } else {
        toast.error("Failed to update Cafe");
      }
    } catch (error) {
      console.log(error);
      toast.error("API call failed");
    }
  };

  useEffect(() => {
    getCafeData();
  }, []);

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
          UPDATE YOUR COLLECTION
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
          Edit Cafe Details
        </Typography>

        <Typography
          sx={{
            color: "#98765d",
            fontSize: "15px",
            mt: 1,
          }}
        >
          Make changes to your existing cafe information.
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
          Update the cafe details below.
        </Typography>

        <Box className="grid grid-cols-2 gap-6">
          <TextField
            value={cafeDetails.name}
            onChange={(e) =>
              setCafeDetails({ ...cafeDetails, name: e.target.value })
            }
            fullWidth
            label="Cafe Name"
            sx={focusStyle}
          />

          <TextField
            value={cafeDetails.location}
            onChange={(e) =>
              setCafeDetails({ ...cafeDetails, location: e.target.value })
            }
            fullWidth
            label="Location"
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
            {[
              "Cozy Cafe",
              "Aesthetic Cafe",
              "Modern Cafe",
              "Luxury Cafe",
              "Budget Cafe",
            ].map((item) => (
              <MenuItem
                key={item}
                value={item}
                sx={{
                  color: "#79563f",
                  "&:hover": {
                    backgroundColor: "#f2e8dc",
                  },
                  "&.Mui-selected": {
                    backgroundColor: "#f7eee4",
                  },
                }}
              >
                {item}
              </MenuItem>
            ))}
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
            <MenuItem
              value="₹100 - ₹300"
              sx={{
                color: "#79563f",
                "&:hover": { backgroundColor: "#f2e8dc" },
                "&.Mui-selected": { backgroundColor: "#f7eee4" },
              }}
            >
              Budget - ₹100 to ₹300
            </MenuItem>

            <MenuItem
              value="₹300 - ₹700"
              sx={{
                color: "#79563f",
                "&:hover": { backgroundColor: "#f2e8dc" },
                "&.Mui-selected": { backgroundColor: "#f7eee4" },
              }}
            >
              Moderate - ₹300 to ₹700
            </MenuItem>

            <MenuItem
              value="₹700 - ₹1500"
              sx={{
                color: "#79563f",
                "&:hover": { backgroundColor: "#f2e8dc" },
                "&.Mui-selected": { backgroundColor: "#f7eee4" },
              }}
            >
              Premium - ₹700 to ₹1500
            </MenuItem>
          </TextField>

          <Box className="col-span-2">
            <TextField
              value={cafeDetails.description}
              onChange={(e) =>
                setCafeDetails({ ...cafeDetails, description: e.target.value })
              }
              fullWidth
              multiline
              rows={4}
              label="Cafe Description"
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
            onClick={handleUpdate}
            startIcon={<FaSave />}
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
            Update Cafe
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default EditCafe;
