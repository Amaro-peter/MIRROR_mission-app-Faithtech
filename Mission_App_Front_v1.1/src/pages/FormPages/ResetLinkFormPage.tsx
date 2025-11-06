import { Box, Flex, VStack, Text, Image, Container, Input, Button } from '@chakra-ui/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

interface ResetPasswordProps {
    email: string;
}

function ResetLinkFormPage() {

    const[inputs, setInputs] = useState<ResetPasswordProps>({
        email: '',
    });

    return (
        <Flex minH="100vh" justifyContent="center" alignItems="center" px={[1, 2, 4]}>
            <Container maxW={["xs", "sm", "md", "container.md"]} padding={0} minW={["220px", "260px", "320px", "auto"]}>
                <VStack justifyContent="center" alignItems="center" spacing={[2, 3, 4]}>
                    <Box
                        width={["80vw", "70vw", "60vw", "50%"]}
                        maxW={["180px", "220px", "300px", "350px"]}
                        height="auto"
                        margin="0 auto"
                    >
                        <Image
                            src="./Mission.png"
                            width="100%"
                            height="auto"
                            alt="Mission img"
                            my={[4, 6, 8]}
                        />
                    </Box>
                    <VStack align="stretch" width="100%">
                        <Box
                            border="1px solid black"
                            borderRadius={4}
                            padding={[2, 3, 5]}
                            marginBottom={[4, 6, 10]}
                        >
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
                                    Defina sua nova senha
                                </Text>
                            </Box>

                            <Box
                                alignItems="center"
                                justifyContent="center"
                                gap={2}
                                my={1}
                                w="100%"
                                maxW={["95vw", "500px"]}
                                h="auto"
                                display="flex"
                                flexDirection="column"
                            >
                                <Text
                                    textAlign="center"
                                    fontSize={["sm", "md", "17px"]}
                                    fontFamily="Inter, sans-serif"
                                    wordBreak="break-word"
                                    whiteSpace="normal"
                                >
                                    Coloque seu email para receber um link de definição de senha.
                                </Text>
                            </Box>

                            <VStack spacing={[2, 4]}>
                                <Input
                                    placeholder='Email'
                                    sx={{
                                        '::placeholder': {
                                            color: 'rgba(0, 0, 0, 0.5)',
                                        },
                                        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                                    }}
                                    border="1px solid #b0b0b0"
                                    width="100%"
                                    height={['32px', '36px', '40px']}
                                    borderRadius="4px"
                                    _hover={{ border: "1px solid black" }}
                                    _focus={{ border: "1px solid black", outline: "none" }}
                                    fontSize={["sm", "md", "20px"]}
                                    type='email'
                                    value={inputs.email}
                                    size="sm"
                                    color="black"
                                    onChange={(e) => setInputs({ ...inputs, email: e.target.value })}
                                />

                                <Button
                                    w="full"
                                    background="#FFA888"
                                    color="black"
                                    size="sm"
                                    fontSize={["sm", "md", "17px"]}
                                    fontFamily="Inter, sans-serif"
                                    _hover={{ background: "#FF8866" }}
                                    borderRadius={8}
                                    height={['32px', '40px', '45px']}
                                >
                                    Enviar link de definição
                                </Button>
                            </VStack>
                        </Box>

                        <Link to="/">
                            <Button
                                w="full"
                                background="#FFA888"
                                color="black"
                                size="sm"
                                fontSize={["sm", "md", "14px"]}
                                fontFamily="Inter, sans-serif"
                                _hover={{ background: "#FF8866" }}
                                border="2px solid black"
                                borderRadius={4}
                                padding={[2, 3, 5]}
                                height={['32px', '40px', '45px']}
                            >
                                <Text
                                    color="black"
                                    fontSize={["md", "lg", "20px"]}
                                    fontFamily="Inter, sans-serif"
                                    cursor="pointer"
                                >
                                    Voltar para área inicial
                                </Text>
                            </Button>
                        </Link>
                    </VStack>
                </VStack>
            </Container>
        </Flex>
    );
};

export default ResetLinkFormPage;