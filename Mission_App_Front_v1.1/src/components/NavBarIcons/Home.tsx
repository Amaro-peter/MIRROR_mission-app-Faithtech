import { Flex, Button, Text } from '@chakra-ui/react';
import { IoHomeOutline } from 'react-icons/io5';

interface HomeProps {
  sizeOfIcon: string;
  sizeOfText: string;
}

function Home({ sizeOfIcon, sizeOfText }: HomeProps) {
  return (
    <Flex
    display={"flex"}
    alignItems={"center"}
    justifyContent={"center"}
    > 
        <Button
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        backgroundColor={"transparent"}
        gap={1}
        _hover={{
          bg: "#fea97fb0",
        }}
        >
          <Flex
          direction={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          mb={0.25}
          >
            <IoHomeOutline size={sizeOfIcon} />
            <Text fontSize={sizeOfText} color={"black"}>Home</Text>
          </Flex>
        </Button> 
    </Flex>
  );
}

export default Home;