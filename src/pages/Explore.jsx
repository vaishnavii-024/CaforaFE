import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";
import { FaSearch, FaMapMarkerAlt, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";

const Explore = () => {
  const [cafeData, setCafeData] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [categoryData, setCategoryData] = useState("all");
  const [priceData, setPriceData] = useState("all");

  const [favoriteData, setFavoriteData] = useState(
    JSON.parse(localStorage.getItem("favorites")) || [],
  );

  const filteredData = cafeData.filter(
    (cafe) =>
      cafe.name.toLowerCase().includes(searchData.toLowerCase()) &&
      (categoryData === "all" ||
        cafe.category.toLowerCase().includes(categoryData)) &&
      (priceData === "all" ||
        (priceData === "low" && cafe.price === "₹100 - ₹300") ||
        (priceData === "medium" && cafe.price === "₹300 - ₹700") ||
        (priceData === "high" && cafe.price === "₹700 - ₹1500")),
  );

  const handleFavorite = (cafe) => {
    let updatedData = [...favoriteData];

    if (favoriteData.some((item) => item.id === cafe.id)) {
      updatedData = favoriteData.filter((item) => item.id !== cafe.id);
    } else {
      updatedData.push(cafe);
    }

    setFavoriteData(updatedData);
    localStorage.setItem("favorites", JSON.stringify(updatedData));
  };

  const getCafeData = async () => {
    try {
      let apiResponse = await axios.get("https://caforabe.onrender.com/cafes");
      setCafeData(apiResponse.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCafeData();
  }, []);

  return (
    <Box
      className="min-h-screen px-16 py-14"
      sx={{
        background:
          "linear-gradient(120deg, #fffdf9 0%, #fbf6ef 50%, #fffaf4 100%)",
      }}
    >
      <Box className="text-center mb-12">
        <Typography
          sx={{
            color: "#a17b5d",
            fontSize: "13px",
            fontWeight: "bold",
            letterSpacing: "2px",
          }}
        >
          FIND YOUR NEXT FAVOURITE
        </Typography>

        <Typography
          sx={{
            color: "#38291f",
            fontSize: "42px",
            fontFamily: "Georgia",
            fontWeight: "bold",
            mt: 2,
          }}
        >
          Explore Cafes
        </Typography>

        <Typography
          sx={{
            color: "#98765d",
            fontSize: "16px",
            mt: 2,
          }}
        >
          Discover beautiful cafes and coffee spots around you.
        </Typography>
      </Box>

      <Box className="flex items-end gap-6 mb-12">
        <Box className="flex-1">
          <Typography
            sx={{
              color: "#79563f",
              fontWeight: "bold",
              fontSize: "14px",
              mb: 1,
            }}
          >
            Search Cafe
          </Typography>

          <TextField
            variant="outlined"
            value={searchData}
            onChange={(e) => setSearchData(e.target.value)}
            placeholder="Search by cafe name..."
            fullWidth
            InputProps={{
              startAdornment: (
                <FaSearch
                  style={{
                    color: "#98765d",
                    marginRight: "12px",
                  }}
                />
              ),
            }}
            sx={{
              backgroundColor: "#fffdf9",
              borderRadius: "12px",
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#eadfd1",
              },
              "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline":
                {
                  borderColor: "#79563f",
                },
              "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                {
                  borderColor: "#79563f",
                  borderWidth: "2px",
                },
            }}
          />
        </Box>

        <Box className="w-1/4">
          <Typography
            sx={{
              color: "#79563f",
              fontWeight: "bold",
              fontSize: "14px",
              mb: 1,
            }}
          >
            Cafe Category
          </Typography>

          <FormControl fullWidth>
            <Select
              value={categoryData}
              onChange={(e) => setCategoryData(e.target.value)}
              variant="outlined"
              sx={{
                backgroundColor: "#fffdf9",
                borderRadius: "12px",
                color: "#79563f",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#eadfd1",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#79563f",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#79563f",
                  borderWidth: "2px",
                },
                "& .MuiSelect-select:focus": {
                  backgroundColor: "transparent",
                },
              }}
            >
              <MenuItem
                value="all"
                sx={{
                  color: "#79563f",
                  "&:hover": { backgroundColor: "#f2e8dc" },
                  "&.Mui-selected": { backgroundColor: "#f7eee4" },
                  "&.Mui-selected:hover": { backgroundColor: "#f2e8dc" },
                }}
              >
                All Categories
              </MenuItem>
              <MenuItem
                value="cozy"
                sx={{
                  color: "#79563f",
                  "&:hover": { backgroundColor: "#f2e8dc" },
                  "&.Mui-selected": { backgroundColor: "#f7eee4" },
                  "&.Mui-selected:hover": { backgroundColor: "#f2e8dc" },
                }}
              >
                Cozy Cafe
              </MenuItem>
              <MenuItem
                value="aesthetic"
                sx={{
                  color: "#79563f",
                  "&:hover": { backgroundColor: "#f2e8dc" },
                  "&.Mui-selected": { backgroundColor: "#f7eee4" },
                  "&.Mui-selected:hover": { backgroundColor: "#f2e8dc" },
                }}
              >
                Aesthetic Cafe
              </MenuItem>
              <MenuItem
                value="modern"
                sx={{
                  color: "#79563f",
                  "&:hover": { backgroundColor: "#f2e8dc" },
                  "&.Mui-selected": { backgroundColor: "#f7eee4" },
                  "&.Mui-selected:hover": { backgroundColor: "#f2e8dc" },
                }}
              >
                Modern Cafe
              </MenuItem>
              <MenuItem
                value="luxury"
                sx={{
                  color: "#79563f",
                  "&:hover": { backgroundColor: "#f2e8dc" },
                  "&.Mui-selected": { backgroundColor: "#f7eee4" },
                  "&.Mui-selected:hover": { backgroundColor: "#f2e8dc" },
                }}
              >
                Luxury Cafe
              </MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Box className="w-1/5">
          <Typography
            sx={{
              color: "#79563f",
              fontWeight: "bold",
              fontSize: "14px",
              mb: 1,
            }}
          >
            Price Range
          </Typography>

          <FormControl fullWidth>
            <Select
              value={priceData}
              onChange={(e) => setPriceData(e.target.value)}
              variant="outlined"
              sx={{
                backgroundColor: "#fffdf9",
                borderRadius: "12px",
                color: "#79563f",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#eadfd1",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#79563f",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#79563f",
                  borderWidth: "2px",
                },
                "& .MuiSelect-select:focus": {
                  backgroundColor: "transparent",
                },
              }}
            >
              <MenuItem
                value="all"
                sx={{
                  color: "#79563f",
                  "&:hover": { backgroundColor: "#f2e8dc" },
                  "&.Mui-selected": { backgroundColor: "#f7eee4" },
                  "&.Mui-selected:hover": { backgroundColor: "#f2e8dc" },
                }}
              >
                All Prices
              </MenuItem>
              <MenuItem
                value="low"
                sx={{
                  color: "#79563f",
                  "&:hover": { backgroundColor: "#f2e8dc" },
                  "&.Mui-selected": { backgroundColor: "#f7eee4" },
                  "&.Mui-selected:hover": { backgroundColor: "#f2e8dc" },
                }}
              >
                Budget (₹100 - ₹300)
              </MenuItem>
              <MenuItem
                value="medium"
                sx={{
                  color: "#79563f",
                  "&:hover": { backgroundColor: "#f2e8dc" },
                  "&.Mui-selected": { backgroundColor: "#f7eee4" },
                  "&.Mui-selected:hover": { backgroundColor: "#f2e8dc" },
                }}
              >
                Moderate (₹300 - ₹700)
              </MenuItem>
              <MenuItem
                value="high"
                sx={{
                  color: "#79563f",
                  "&:hover": { backgroundColor: "#f2e8dc" },
                  "&.Mui-selected": { backgroundColor: "#f7eee4" },
                  "&.Mui-selected:hover": { backgroundColor: "#f2e8dc" },
                }}
              >
                Premium (₹700 - ₹1500)
              </MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      <Box className="grid grid-cols-3 gap-8">
        {filteredData.map((cafe, index) => (
          <Box
            key={index}
            className="relative h-[390px] overflow-hidden rounded-2xl cursor-pointer group"
            sx={{ textDecoration: "none" }}
          >
            <Link to={`/cafedetails/${cafe.id}`}>
              <img
                src={cafe.image}
                alt={cafe.name}
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />
            </Link>

            <Box
              className="absolute inset-0"
              sx={{
                background:
                  "linear-gradient(to top, rgba(35,23,15,0.85), transparent 65%)",
              }}
            />

            <Box className="absolute top-5 right-5 bg-white/90 rounded-full p-3">
              <FaHeart
                onClick={() => handleFavorite(cafe)}
                style={{
                  color: favoriteData.some((item) => item.id === cafe.id)
                    ? "red"
                    : "#a65d4e",
                  fontSize: "17px",
                  cursor: "pointer",
                }}
              />
            </Box>

            <Link
              to={`/cafedetails/${cafe.id}`}
              className="absolute bottom-0 left-0 w-full p-6"
              style={{ textDecoration: "none" }}
            >
              <Typography
                sx={{
                  color: "#f2dfc9",
                  fontSize: "12px",
                  fontWeight: "bold",
                  mb: 1,
                }}
              >
                {cafe.category}
              </Typography>

              <Typography
                sx={{
                  color: "white",
                  fontSize: "25px",
                  fontFamily: "Georgia",
                  fontWeight: "bold",
                }}
              >
                {cafe.name}
              </Typography>

              <Box className="flex items-center justify-between mt-3">
                <Typography
                  sx={{
                    color: "#f5e9dd",
                    fontSize: "13px",
                  }}
                >
                  <FaMapMarkerAlt
                    style={{
                      display: "inline",
                      marginRight: "6px",
                    }}
                  />
                  {cafe.location}
                </Typography>

                <Typography
                  sx={{
                    color: "#f5e9dd",
                    fontWeight: "bold",
                  }}
                >
                  {cafe.price}
                </Typography>
              </Box>
            </Link>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Explore;
