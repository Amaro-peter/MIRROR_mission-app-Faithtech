import { Box, Flex, VStack, Text, Image, Container } from '@chakra-ui/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import DonorSignUpForm from '../../components/DonorForm/DonorSignUpForm';
import LoginForm from '../../components/LoginForm/LoginForm';

function DonorFormPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <Flex minHeight="100vh" justifyContent="center" alignItems="center" px={[1, 2, 4]} marginTop={[1, 2, 3]} marginBottom={[1, 2, 3]}>
      <Container maxW={["xs", "sm", "md", "container.md"]} padding={0} minW={["220px", "260px", "320px", "auto"]}>
        <VStack justifyContent="center" alignItems="center" gap={[2, 3, 4]}>
          <Box
            width={["80vw", "70vw", "60vw", "50%"]}
            maxW={["180px", "220px", "300px", "350px"]}
            height="auto"
            margin="0 auto"
          >
            <Image
              src="./LogoMissionApp.svg"
              width="100%"
              height="auto"
              alt="Telefone img"
            />
          </Box>
          <VStack spacing={[2, 3, 4]} align="stretch" width="100%">

            <Box border="1px solid black" borderRadius={4} padding={[2, 3, 5]}>
              {isLogin ? null : (
                <Box
                  justifyContent="center"
                  alignItems="center"
                  gap={2}
                  my={2}
                  w="full"
                >
                  <Text textAlign="center" fontSize={["lg", "xl", "2xl"]} fontWeight="bold" fontFamily="Inter, sans-serif">
                    Cadastro de apoiador
                  </Text>
                </Box>
              )}

              <VStack spacing={[2, 4]}>
                {isLogin ? <LoginForm /> : <DonorSignUpForm />}
              </VStack>

              {isLogin ? (
                <Flex justifyContent="center" alignItems="center" gap={2} marginTop={[3, 5, 7]} w="full">
                  <Link to="/resetForm">
                    <Text color="orange.700" fontSize={["md", "lg", "20px"]} fontFamily="Inter, sans-serif" cursor="pointer">
                      Esqueceu a senha?
                    </Text>
                  </Link>
                </Flex>
              ) : null}
            </Box>

            <Box border="1px solid black" borderRadius={4} padding={[1, 2]}>
              <VStack alignItems="center" justifyContent="center">
                <Box mx={2} fontFamily="Inter, sans-serif" fontSize={["md", "lg", "20px"]}>
                  {isLogin ? "Não tem conta?" : "Já tem uma conta?"}
                </Box>
                <Box onClick={() => setIsLogin(!isLogin)} fontSize={["md", "lg", "20px"]} fontFamily="Inter, sans-serif" color="orange.600" cursor="pointer">
                  {isLogin ? "Cadastre-se" : "Log in"}
                </Box>
              </VStack>
            </Box>

            <Box border="1px solid black" borderRadius={4} padding={[1, 2]}>
              <VStack alignItems="center" justifyContent="center">
                <Text color="black" fontSize={["md", "lg", "20px"]} fontFamily="Inter, sans-serif" cursor="pointer">
                  Missionário ou projeto social?
                </Text>
                <Box mx={2}>
                  <Link to="/">
                    <Text color="orange.600" fontSize={["md", "lg", "20px"]} fontFamily="Inter, sans-serif" cursor="pointer">
                      Página inicial
                    </Text>
                  </Link>
                </Box>
              </VStack>
            </Box>
          </VStack>
        </VStack>
      </Container>
    </Flex>
  );
};

export default DonorFormPage;