import { Flex, Spacer } from "@chakra-ui/react";
import Home from "../NavBarIcons/Home";
import Search from "../NavBarIcons/Search";
import Projects from "../NavBarIcons/Projects";
import ProfileArea from "../NavBarIcons/ProfileArea";
import LogOut from "../NavBarIcons/LogOut";

interface NavBarItemsProps {
  sizeOfIcon: string;
  sizeOfText: string;
  isLargerThanBase: boolean;
}

function BarItems( {sizeOfIcon, sizeOfText}: NavBarItemsProps ) {
  return (
    <Flex
    direction={"row"}
    gap={5}
    overflow={"auto"}
    whiteSpace={"nowrap"}
    textOverflow={"ellipsis"}
    
    >
        <Home sizeOfIcon={sizeOfIcon} sizeOfText={sizeOfText} />
        <Search sizeOfIcon={sizeOfIcon} sizeOfText={sizeOfText} />
        <Projects sizeOfIcon={sizeOfIcon} sizeOfText={sizeOfText} />
        <ProfileArea sizeOfIcon={sizeOfIcon} sizeOfText={sizeOfText} />
        <Spacer />
        <Spacer />
        <LogOut sizeOfIcon={sizeOfIcon} sizeOfText={sizeOfText} />
            
    </Flex>
  );
}

export default BarItems;