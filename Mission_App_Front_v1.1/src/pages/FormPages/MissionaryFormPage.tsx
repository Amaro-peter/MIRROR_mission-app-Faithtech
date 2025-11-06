import { Box, Button, Flex, VStack, Text, Image, Container } from '@chakra-ui/react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import LoginForm from '../../components/LoginForm/LoginForm';
import MissionarySignUp from '../../components/MissionaryForm/MissionarySignUpForm';

function AuthMissionaryForm() {
  const [isLogin, setIsLogin] = useState(true);

  const navigate = useNavigate();

  return (
    <Flex
      minHeight="100vh"
      justifyContent="center"
      alignItems="center"
      px={[1, 2, 4]}
      marginTop={[1, 2, 3]}
      marginBottom={[1, 2, 3]}
      bg="white"
    >
      <Container
        maxW={["xs", "sm", "md", "container.md"]}
        padding={0}
        minW={["220px", "260px", "320px", "auto"]}
      >
        <VStack
          justifyContent="center"
          alignItems="center"
          gap={[2, 3, 4]}
          spacing={[2, 3, 4]}
        >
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

          <VStack spacing={[1, 2]} align="stretch" width="100%">
            <Box
              border="1px solid black"
              borderRadius={4}
              padding={[1, 2]}
            >
              <VStack alignItems="center" justifyContent="center">
                <Box
                  mx={1}
                  fontFamily="Inter, sans-serif"
                  fontSize={["md", "lg", "20px"]}
                  textAlign="center"
                >
                  {isLogin ? (
                    <Box
                      alignItems="center"
                      justifyContent="center"
                      gap={2}
                      w={["90vw", "300px"]}
                      maxW={["180px", "300px"]}
                      h="auto"
                      display="flex"
                      flexDirection="column"
                    >
                      <Text
                        justifyContent="center"
                        textAlign="center"
                        fontSize={["sm", "md", "20px"]}
                        fontFamily="Inter, sans-serif"
                      >
                        Quer fazer parte da plataforma?
                      </Text>
                    </Box>
                  ) : (
                    <Text fontSize={["sm", "md", "20px"]}>Já tem uma conta?</Text>
                  )}
                </Box>
                <Box
                  onClick={() => setIsLogin(!isLogin)}
                  fontSize={["md", "lg", "20px"]}
                  fontFamily="Inter, sans-serif"
                  color="orange.600"
                  cursor="pointer"
                  mt={[1, 2]}
                >
                  {isLogin ? "Aplique-se!" : "Login"}
                </Box>
              </VStack>
            </Box>

            <Box border="1px solid black" borderRadius={4} padding={[1, 2]}>
              <VStack alignItems="center" justifyContent="center">
                <Text
                  color="black"
                  fontSize={["md", "lg", "20px"]}
                  fontFamily="Inter, sans-serif"
                  cursor="pointer"
                  textAlign="center"
                >
                  Apoiador ou projeto social?
                </Text>
                <Box mx={2}>
                  <Link to="/">
                    <Text
                      color="orange.600"
                      fontSize={["md", "lg", "20px"]}
                      fontFamily="Inter, sans-serif"
                      cursor="pointer"
                      textAlign="center"
                    >
                      Página inicial
                    </Text>
                  </Link>
                </Box>
              </VStack>
            </Box>

            <Box
              border="1px solid black"
              borderRadius={4}
              padding={[2, 3, 5]}
            >
              {isLogin ? null : (
                <Box
                  justifyContent="center"
                  alignItems="center"
                  gap={2}
                  my={2}
                  w="full"
                >
                  <Text
                    textAlign="center"
                    fontSize={["lg", "xl", "2xl"]}
                    fontWeight="bold"
                    fontFamily="Inter, sans-serif"
                  >
                    Formulário de aplicação
                  </Text>
                </Box>
              )}

              <VStack spacing={[1, 2]}>
                {isLogin ? <LoginForm /> : <MissionarySignUp />}
              </VStack>

              {isLogin ? (
                <VStack mt={[2, 4]} spacing={[1, 2]}>
                  <Button
                    w="full"
                    height={["40px", "45px", "50px"]}
                    borderRadius={10}
                    background="#FFA888"
                    color="black"
                    size="sm"
                    fontSize={["md", "lg", "20px"]}
                    fontFamily="Inter, sans-serif"
                    _hover={{ background: "#FF8866" }}
                    onClick={() => navigate('/resetForm')}
                  >
                    Pimeiro acesso aqui
                  </Button>
                </VStack>
              ) : null}

              {isLogin ? (
                <Flex
                  justifyContent="center"
                  alignItems="center"
                  gap={2}
                  marginTop={[3, 5, 7]}
                  w="full"
                >
                  <Link to="/resetForm">
                    <Text
                      color="orange.700"
                      fontSize={["md", "lg", "20px"]}
                      fontFamily="Inter, sans-serif"
                      cursor="pointer"
                      textAlign="center"
                    >
                      Esqueceu a senha?
                    </Text>
                  </Link>
                </Flex>
              ) : null}
            </Box>
          </VStack>
        </VStack>
      </Container>
    </Flex>
  );
}

export default AuthMissionaryForm;