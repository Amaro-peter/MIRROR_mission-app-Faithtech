import { Flex, Text, Avatar, Button } from '@chakra-ui/react';

interface ProfileAreaProps {
  sizeOfIcon: string;
  sizeOfText: string;
}

function ProfileArea({ sizeOfText }: ProfileAreaProps) {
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
        gap={0.25}
        _hover={{
          bg: "#fea97fb0",
        }}
        >
          <Flex
          direction={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          >
            <Avatar size="xs" />
            <Text fontSize={sizeOfText} color={"black"}>Conta</Text>
          </Flex>
          
        </Button>
    </Flex>
    
  );
}

export default ProfileArea;