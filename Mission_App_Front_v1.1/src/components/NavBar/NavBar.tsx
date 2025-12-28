import {
  Box,
  Flex,
  Button,
  Image,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import Return from "../NavBarIcons/Return";
import Search from "../NavBarIcons/Search";
import NavBarItems from "./NavBarItems";

interface NavBarProps {
  isLargerThanBase: boolean;
  setIsFetching: (fetching: boolean) => void;
}

const navHeight = { base: "43px", md: "55px" };

function NavBar({ isLargerThanBase }: NavBarProps) {
  const navigate = useNavigate();

  return (
    <>
      <Box
      as="nav"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={1000}
      bg="white"
      borderBottom="2px solid black"
      boxShadow="0 2px 4px rgba(0,0,0,0.06)"
      px={{ base: 4, md: 8 }}
      h={navHeight}
      minH={navHeight}
      display="flex"
      alignItems="center"
      >
        {isLargerThanBase ? (
          <Flex
            direction="row"
            align="center"
            justify="space-between"
            w="100%"
          >
            <Image
              src="/LogoMissionApp.svg"
              alt="Mission Logo"
              width={{ base: "70%", md: "80%", lg: "90%" }}
              maxWidth="200px"
              minWidth="100px"
              height="auto"
            />

            <NavBarItems
              sizeOfIcon="1.5em"
              sizeOfText="0.875em"
              isLargerThanBase={isLargerThanBase}
            />

          </Flex>
        ) : (
          <Flex
            direction="row"
            align="center"
            justify="space-between"
            w="100%"
          >
            <Return />

            <Flex align="center">

              <Search sizeOfIcon="1.5em" sizeOfText="0.75em" />

              <Menu>
                <MenuButton
                  as={Button}
                  variant="ghost"
                  ml={2}
                  aria-label="Open menu"
                  _hover={{ bg: "#FFE3D6" }}
                  _active={{ bg: "#FFD2BC" }}
                  p={2}
                  borderRadius="full"
                  boxShadow="sm"
                >
                  <HamburgerIcon w={6} h={6} color="black" />
                </MenuButton>
                <MenuList
                  bg="#ffffffff"
                  border="2px solid #ff8766cb"
                  boxShadow="0 6px 24px rgba(255, 168, 136, 0.18)"
                  zIndex={3001}
                  px={2}
                  py={2}
                  borderRadius="xl"
                  minW="190px"
                >
                  <MenuItem
                    onClick={() => {/* lógica de logout */}}
                    bg="transparent"
                    color="#222"
                    fontWeight="semibold"
                    fontFamily="Inter, sans-serif"
                    borderRadius="md"
                    border="1.5px solid #000000ff"
                    mb={2}
                    _hover={{
                      bg: "#FF8866",
                      color: "white",
                      borderColor: "#000000ff",
                      boxShadow: "0 2px 8px rgba(255, 168, 136, 0.10)",
                      transform: "scale(1.04)",
                    }}
                    py={3}
                    px={4}
                    transition="all 0.2s"
                  >
                    Sair
                  </MenuItem>
                  <MenuItem
                    onClick={() => navigate("/search")}
                    bg="transparent"
                    color="#222"
                    fontWeight="semibold"
                    fontFamily="Inter, sans-serif"
                    borderRadius="md"
                    border="1.5px solid #000000ff"
                    mb={2}
                    _hover={{
                      bg: "#FF8866",
                      color: "white",
                      borderColor: "#000000ff",
                      boxShadow: "0 2px 8px rgba(255, 168, 136, 0.10)",
                      transform: "scale(1.04)",
                    }}
                    py={3}
                    px={4}
                    transition="all 0.2s"
                  >
                    Conta
                  </MenuItem>
                  <MenuItem
                    onClick={() => navigate("/projects")}
                    bg="transparent"
                    color="#222"
                    fontWeight="semibold"
                    fontFamily="Inter, sans-serif"
                    borderRadius="md"
                    border="1.5px solid #000000ff"
                    mb={2}
                    _hover={{
                      bg: "#FF8866",
                      color: "white",
                      borderColor: "#000000ff",
                      boxShadow: "0 2px 8px rgba(255, 168, 136, 0.10)",
                      transform: "scale(1.04)",
                    }}
                    py={3}
                    px={4}
                    transition="all 0.2s"
                  >
                    Projetos
                  </MenuItem>
                  <MenuItem
                    onClick={() => navigate("/")}
                    bg="transparent"
                    color="#222"
                    fontWeight="semibold"
                    fontFamily="Inter, sans-serif"
                    borderRadius="md"
                    border="1.5px solid #000000ff"
                    _hover={{
                      bg: "#FF8866",
                      color: "white",
                      borderColor: "#000000ff",
                      boxShadow: "0 2px 8px rgba(255, 168, 136, 0.10)",
                      transform: "scale(1.04)",
                    }}
                    py={3}
                    px={4}
                    transition="all 0.2s"
                  >
                    Home
                  </MenuItem>
                </MenuList>
              </Menu>
            </Flex>
          </Flex>
        )}
      </Box>
    </>
  );
}

export default NavBar;
