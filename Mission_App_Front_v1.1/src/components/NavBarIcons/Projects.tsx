import { Flex, Text, Button } from '@chakra-ui/react';
import { IoBagOutline } from 'react-icons/io5';

interface ProjectsProps {
  sizeOfIcon: string;
  sizeOfText: string;
}

function Projects({ sizeOfIcon, sizeOfText }: ProjectsProps) {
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
            <IoBagOutline size={sizeOfIcon} />
            <Text fontSize={sizeOfText} color={"black"}>
                Projetos
            </Text>

          </Flex>
          
        </Button>
    </Flex>
  );
}

export default Projects;