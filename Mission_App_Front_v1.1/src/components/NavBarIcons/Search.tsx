import { Flex, Text, Button } from '@chakra-ui/react';
import { IoSearchOutline } from 'react-icons/io5';

interface SearchProps {
  sizeOfIcon: string;
  sizeOfText: string;
}

function Search({ sizeOfIcon, sizeOfText }: SearchProps) {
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
            <IoSearchOutline size={sizeOfIcon} />
          
            <Text fontSize={sizeOfText} color={"black"}>
              Pesquisar
            </Text>
          </Flex>
          
        </Button>
    </Flex> 
  );
}

export default Search;