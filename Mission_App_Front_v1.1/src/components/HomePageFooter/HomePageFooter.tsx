import { Flex, Button, Text, VStack, HStack, Link, Box, Divider, Icon } from "@chakra-ui/react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

function HomePageFooter() {
  const currentYear = new Date().getFullYear();

  const handleContactClick = () => {
    console.log("Navigate to contact page or open contact modal");
  };

  const socialLinks = [
    { icon: FaFacebook, href: "#", label: "Facebook" },
    { icon: FaInstagram, href: "#", label: "Instagram" },
    { icon: FaTwitter, href: "#", label: "Twitter" },
    { icon: FaLinkedin, href: "#", label: "LinkedIn" },
  ];

  const footerLinks = [
    { label: "Sobre", href: "#" },
    { label: "Termos de Uso", href: "#" },
    { label: "Política de Privacidade", href: "#" },
    { label: "FAQ", href: "#" },
  ];

  return (
    <Box 
        as="footer" 
        w="100%" 
        bg="white" 
        borderTop="1px solid" 
        boxShadow="0 -8px 24px -4px rgba(0,0,0,0.55)" 
        borderColor="gray.200"
    >
      <Flex
        direction="column"
        maxW="container.xl"
        mx="auto"
        px={{ base: 4, md: 6, lg: 8 }}
        py={{ base: 6, md: 8 }}
        gap={{ base: 6, md: 8 }}
      >
        {/* Main Content */}
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align={{ base: "center", md: "flex-start" }}
          gap={{ base: 6, md: 4 }}
          w="100%"
        >
          {/* Brand Section */}
          <VStack align={{ base: "center", md: "flex-start" }} spacing={3} flex={1}>
            <Text
              fontSize={{ base: "xl", md: "2xl" }}
              fontWeight="bold"
              fontFamily="Inter, sans-serif"
            >
              Mission App
            </Text>
            <Text
              fontSize={{ base: "sm", md: "md" }}
              color="gray.600"
              textAlign={{ base: "center", md: "left" }}
              maxW="300px"
            >
              Conheça. Ore. Compartilhe
            </Text>
          </VStack>

          {/* Quick Links */}
          <VStack
            align={{ base: "center", md: "flex-start" }}
            spacing={2}
            flex={1}
            display={{ base: "none", md: "flex" }}
          >
            <Text fontSize="sm" fontWeight="semibold" color="gray.700" mb={1}>
              Links Rápidos
            </Text>
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                fontSize="sm"
                color="gray.600"
                _hover={{ color: "orange.500", textDecoration: "none" }}
                transition="color 0.2s"
              >
                {link.label}
              </Link>
            ))}
          </VStack>

          {/* Contact Section */}
          <VStack align="center" spacing={3} flex={1}>
            <Button
              size={{ base: "sm", md: "md" }}
              h={{ base: "36px", md: "40px" }}
              px={{ base: 4, md: 6 }}
              borderRadius="full"
              bg="black"
              color="white"
              _hover={{
                bg: "gray.700",
                transform: "translateY(-2px)",
                boxShadow: "lg",
              }}
              _active={{
                bg: "gray.800",
                transform: "translateY(0)",
              }}
              transition="all 0.2s ease-in-out"
              onClick={handleContactClick}
              fontSize={{ base: "sm", md: "md" }}
            >
              Entre em contato
            </Button>

            {/* Social Media Links */}
            <HStack spacing={3} pt={2}>
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  _hover={{ transform: "scale(1.1)" }}
                  transition="transform 0.2s"
                >
                  <Icon
                    as={social.icon}
                    boxSize={{ base: 5, md: 6 }}
                    color="gray.600"
                    _hover={{ color: "orange.500" }}
                    transition="color 0.2s"
                  />
                </Link>
              ))}
            </HStack>
          </VStack>
        </Flex>

        {/* Mobile Quick Links */}
        <HStack
          display={{ base: "flex", md: "none" }}
          wrap="wrap"
          justify="center"
          spacing={3}
          divider={<Box h={1} w={1} bg="gray.400" borderRadius="full" />}
        >
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              fontSize="xs"
              color="gray.600"
              _hover={{ color: "orange.500", textDecoration: "none" }}
            >
              {link.label}
            </Link>
          ))}
        </HStack>

        <Divider borderColor="gray.300" />

        {/* Copyright */}
        <Flex
          direction={{ base: "column", sm: "row" }}
          justify="center"
          align="center"
          gap={2}
        >
          <Text fontSize={{ base: "xs", md: "sm" }} color="gray.600" textAlign="center">
            © {currentYear} Mission App.
          </Text>
        </Flex>
      </Flex>
    </Box>
  );
}

export default HomePageFooter;
