import { Box, Flex, Container, VStack, Image, Button } from '@chakra-ui/react'
import { Link } from 'react-router-dom';
import MenuPageButtons from '../components/MenuPageButtons/MenuPageButtons';

function MenuPage() {
  return (
    <Flex minHeight={"100vh"} justifyContent={"center"} alignItems={"center"} px={4} marginTop={2}>
        <Container maxW={"container.md"} padding={0}>
            <VStack justifyContent={"center"} alignItems={"center"} gap={0}>
                <Box
                width={["100%", "75%", "50%"]}
                height={"auto"}
                margin={"0 auto"}

                >
                    <Image src="./LogoMissionApp.svg" 
                    width={"100%"}
                    height={"auto"}
                    alt="Telefone img"
                     />
                </Box>
                <VStack spacing={4} align={"stretch"}>
                    
                    <VStack gap={1} justifyContent={"center"}>

                        <MenuPageButtons />

                        <Box textAlign={"center"} fontWeight={"bold"} fontFamily={"Inter, sans-serif"}>
                            Obtenha o app.
                        </Box>

                        <VStack gap={2} justifyContent={"center"}>
                            <Image src="./google.png" h={"10"} alt={"Play Store"} />
                            <Image src="./apple.png" h={"10"} alt={"App Store"} />
                        </VStack>

                        <Link to={"/authAdmin"}>
                            <Button
                            width={{ base: "120px" }}
                            height={{ base: "35px" }}
                            backgroundColor="#000000ff"
                            border="1px solid #CCC"
                            borderRadius="5px"
                            fontSize="16px"
                            fontWeight="bold"
                            color="#dcdcdcff"
                            _hover={{ backgroundColor: "#acaca9ff", color: "#000000ff" }} marginTop={5} marginBottom={3}
                            >
                                Administrador
                            </Button>
                        </Link>

                    </VStack>
                </VStack>    
            </VStack> 
        </Container>
    </Flex>
  );
}

export default MenuPage;