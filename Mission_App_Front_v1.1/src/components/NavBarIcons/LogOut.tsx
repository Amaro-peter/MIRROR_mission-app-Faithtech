import { Flex, Button, Text } from '@chakra-ui/react';
import { IoIosLogOut } from 'react-icons/io';
import { useLocation, useNavigate } from 'react-router-dom';

interface LogOutProps {
  sizeOfIcon: string;
  sizeOfText: string;
}

function LogOut({ sizeOfIcon, sizeOfText }: LogOutProps) {

  const navigate = useNavigate();
  const location = useLocation();

  const isEditPage = location.pathname.includes('/EditHeader') || location.pathname.includes('/EditProject');

  if(isEditPage) {
    return null;
  }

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
        gap={2}
        mb={1}
        mt={1}
        _hover={{
          bg: "#fea97fb0",
        }}
        >
          <IoIosLogOut size={sizeOfIcon} />
          <Text fontSize={sizeOfText}>Sair</Text>
        </Button> 
    </Flex>
  )
}

export default LogOut;