import { Box, VStack } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import React from 'react';

function MenuPageButtons() {
  // Custom button style and hover handlers
  const buttonStyle: React.CSSProperties = {
    backgroundColor: "#fea375ff",
    border: "2px solid black",
    color: "#000000ff",
    fontSize: "1rem",
    fontWeight: "bold",
    transition: "all 0.25s ease-in-out",
    padding: "0.5em 1em",
    borderRadius: "0.3em",
    minHeight: "44px",
    width: "100%",
    minWidth: 0,
    fontFamily: "Inter, sans-serif",
    display: "block",
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = "#FF8866";
    e.currentTarget.style.transform = "scale(1.02)";
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.backgroundColor = "#FFC3A5";
    e.currentTarget.style.transform = "scale(1)";
  };

  return (
    <Box padding={{ base: 2, md: 5 }}>
      <VStack spacing={{ base: 2, md: 4 }} align="stretch">
        <Link to="/donorSignPage">
          <button
            style={buttonStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Sou um apoiador
          </button>
        </Link>
        <Link to="/missionarySignPage">
          <button
            style={buttonStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Sou um missionário
          </button>
        </Link>
        <Link to="/socialProjectSignPage">
          <button
            style={buttonStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            Sou um projeto social
          </button>
        </Link>
      </VStack>
    </Box>
  );
}

export default MenuPageButtons;