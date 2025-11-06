import { Button, Flex, VStack } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <VStack alignItems="center" gap={1} textAlign="center" marginTop="50px">
        <h1>Página não encontrada</h1>
        <p>A página que você procura não existe.</p>
        <Flex direction={"column"} gap={1}>
        <Button
        background="#FFA888"
        color="black"
        fontFamily="Inter, sans-serif"
        fontWeight="bold"
        fontSize="13px"
        borderRadius="8px"
        border="2px solid #FF8866"
        height="45px"
        _hover={{ background: "#FF8866", color: "white" }}
        onClick={() => navigate("/")}
        >
            Voltar para página inicial
        </Button>
        </Flex>
    </VStack>
  );
}

export default NotFoundPage;