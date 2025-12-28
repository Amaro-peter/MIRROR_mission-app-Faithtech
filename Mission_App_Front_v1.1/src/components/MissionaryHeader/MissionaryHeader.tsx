import {
  Box,
  Button,
  Flex,
  VStack,
  Text,
  Avatar,
  Divider,
  Container,
  useDisclosure,
  useClipboard,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  Input,
  ModalHeader,
  ModalOverlay,
  Stack,
  Heading,
  Center,
  HStack,
  Tab,
} from '@chakra-ui/react';
import { useCallback, useEffect, useState } from 'react';

type Tab = 'Projeto' | 'Postagens';

const DEFAULT_TAB: Tab = 'Projeto';

interface MissionaryHeaderProps {
  unauthenticated?: boolean;
  // Controlled props: if activeTab is provided, component becomes controlled.
  activeTab?: Tab;
  //Initial value when uncontrolled
  defaultActiveTab?: Tab;
  //Notified on any tab change
  onTabChange?: (tab: Tab) => void;

}

function MissionaryHeader({ 
  unauthenticated = false,
  activeTab: activeTabProp,
  defaultActiveTab = DEFAULT_TAB,
  onTabChange, 
}: MissionaryHeaderProps) {
   
  const isControlled = activeTabProp !== undefined;
  const [internalActiveTab, setInternalActiveTab] = useState<Tab>(defaultActiveTab);
  const activeTab = isControlled ? activeTabProp! : internalActiveTab;;

  const setActive = useCallback(
    (tab: Tab) => {
      if (!isControlled) {
        setInternalActiveTab(tab);
      } else {
        onTabChange?.(tab);
      }
    },
    [isControlled, onTabChange]
  );

  // Fake data and hooks
  const [linkValue, setLinkValue] = useState<string>('');
  const [imageLoaded] = useState<boolean>(true);
  
  const visitingOwnProfileAndAuth = !unauthenticated; // Fake logic
  const isFollowing = false; // Fake state
  const isUpdatingFollow = false;
  const isUpdatingUnfollow = false;

  // Fake user profile data
  const userProfile = {
    profilePicture: 'https://bit.ly/sage-adebayo',
    fullName: 'João Silva',
    username: '@joaosilva',
    bio: 'Missionário há 10 anos, levando esperança e fé para comunidades carentes.',
    publicEmail: 'joao@example.com',
    publicPhone: '+55 11 98765-4321',
  };

  // Modal states
  const { isOpen: isContactOpen, onOpen: onContactOpen, onClose: onContactClose } = useDisclosure();
  const { isOpen: isLinkOpen, onOpen: onLinkOpen, onClose: onLinkClose } = useDisclosure();
  const { isOpen: isDonateOpen, onOpen: onDonateOpen, onClose: onDonateClose } = useDisclosure();

  // Clipboard hooks
  const { hasCopied: hasCopiedEmail, onCopy: onCopyEmail } = useClipboard(userProfile.publicEmail);
  const { hasCopied: hasCopiedPhone, onCopy: onCopyPhone } = useClipboard(userProfile.publicPhone);
  const { hasCopied: hasCopiedLink, onCopy: onCopyLink } = useClipboard(linkValue);

  // Fake handlers
  const handleEditClick = () => console.log('Navigate to edit');
  const handleFollowersClick = () => console.log('Navigate to followers');
  const handleFollowUnfollow = () => console.log('Toggle follow');
  const handleLinkClick = () => {
    setLinkValue(window.location.href);
    onLinkOpen();
  };
  const handleDonateClick = () => console.log('Navigate to donate');

  const tabs = ['Projeto', 'Postagens'] as Tab[];

  useEffect(() => {
    if(!isControlled) {
      onTabChange?.(internalActiveTab);
    }
  }, [internalActiveTab, isControlled, onTabChange]);

  return (
    <Container maxW="container.lg" px={{ base: 0, sm: 4 }}>
      <Flex
        w="100%"
        maxW={{ base: "100%", md: "85%", lg: "80%" }}
        bg="white"
        color="black"
        border="1px solid"
        borderColor="gray.200"
        borderRadius={{ base: 8, md: 12 }}
        p={{ base: 4, sm: 5, md: 6 }}
        boxShadow="lg"
        direction="column"
        mx="auto"
        gap={{ base: 3, md: 4 }}
      >
        {/* Header Section with Avatar and Actions */}
        <Flex
          direction={{ base: "column", sm: "row" }}
          align={{ base: "center", sm: "flex-start" }}
          justify="space-between"
          gap={{ base: 4, sm: 3 }}
          w="100%"
        >
          <Avatar
            src={userProfile.profilePicture}
            name={userProfile.fullName}
            size={{ base: "xl", md: "2xl" }}
            style={{
              backgroundColor: imageLoaded ? 'transparent' : 'rgb(250, 192, 121)',
            }}
          />

          <HStack
            spacing={{ base: 2, sm: 3 }}
            wrap="wrap"
            justify={{ base: "center", sm: "flex-end" }}
          >
            {visitingOwnProfileAndAuth ? (
              <>
                <Button
                  size={{ base: "sm", md: "md" }}
                  h={{ base: "32px", md: "36px" }}
                  px={{ base: 3, md: 4 }}
                  border="2px solid black"
                  borderRadius="full"
                  bg="#FFC3A5"
                  boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
                  _hover={{
                    bg: "#FF8866",
                    boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
                    transform: "scale(1.02)",
                  }}
                  transition="all 0.2s ease-in-out"
                  onClick={handleFollowersClick}
                  fontSize="sm"
                >
                  Seguidores
                </Button>

                <Button
                  size={{ base: "sm", md: "md" }}
                  h={{ base: "32px", md: "36px" }}
                  px={{ base: 3, md: 4 }}
                  border="2px solid black"
                  borderRadius="full"
                  bg="#FFC3A5"
                  boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
                  _hover={{
                    bg: "#FF8866",
                    boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
                    transform: "scale(1.02)",
                  }}
                  transition="all 0.2s ease-in-out"
                  onClick={handleEditClick}
                  fontSize="sm"
                >
                  Editar
                </Button>
              </>
            ) : !unauthenticated ? (
              <>
                <Button
                  size={{ base: "sm", md: "md" }}
                  h={{ base: "32px", md: "36px" }}
                  px={{ base: 3, md: 4 }}
                  border="2px solid black"
                  borderRadius="full"
                  bg="#FFC3A5"
                  boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
                  _hover={{
                    bg: "#FF8866",
                    boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
                    transform: "scale(1.02)",
                  }}
                  transition="all 0.2s ease-in-out"
                  onClick={handleFollowUnfollow}
                  isLoading={isUpdatingFollow || isUpdatingUnfollow}
                  fontSize="sm"
                >
                  {isFollowing ? "Seguindo" : "Seguir"}
                </Button>

                <Button
                  size={{ base: "sm", md: "md" }}
                  h={{ base: "32px", md: "36px" }}
                  px={{ base: 3, md: 4 }}
                  border="2px solid black"
                  borderRadius="full"
                  bg="#FFC3A5"
                  boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
                  _hover={{
                    bg: "#FF8866",
                    boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
                    transform: "scale(1.02)",
                  }}
                  transition="all 0.2s ease-in-out"
                  onClick={handleDonateClick}
                  fontSize="sm"
                >
                  Doar
                </Button>
              </>
            ) : (
              <Button
                size={{ base: "sm", md: "md" }}
                h={{ base: "32px", md: "36px" }}
                px={{ base: 3, md: 4 }}
                border="2px solid black"
                borderRadius="full"
                bg="#FFC3A5"
                boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
                _hover={{
                  bg: "#FF8866",
                  boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
                  transform: "scale(1.02)",
                }}
                transition="all 0.2s ease-in-out"
                onClick={onDonateOpen}
                fontSize="sm"
              >
                Doar
              </Button>
            )}
          </HStack>
        </Flex>

        {/* Profile Info */}
        <VStack align="flex-start" spacing={1} w="100%">
          <Text
            fontFamily="Inter, sans-serif"
            fontWeight="bold"
            fontSize={{ base: "xl", sm: "2xl", md: "3xl" }}
            lineHeight="shorter"
          >
            {userProfile.fullName}
          </Text>

          <Text
            fontFamily="Inter, sans-serif"
            fontWeight="medium"
            fontSize="md"
          >
            (missionário)
          </Text>

          <Text
            fontFamily="Inter, sans-serif"
            fontWeight="semibold"
            fontSize="md"
          >
            {userProfile.username}
          </Text>

          <Text
            fontSize="md"
            fontFamily="Inter, sans-serif"
            mt={1}
          >
            {userProfile.bio}
          </Text>
        </VStack>

        {/* Action Buttons */}
        <HStack spacing={2} wrap="wrap" w="100%">
          <Button
            size={{ base: "sm", md: "md" }}
            h={{ base: "32px", md: "36px" }}
            px={{ base: 3, md: 4 }}
            border="2px solid black"
            borderRadius="full"
            bg="#FFC3A5"
            boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
            _hover={{
              bg: "#FF8866",
              boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
              transform: "scale(1.02)",
            }}
            transition="all 0.2s ease-in-out"
            onClick={handleLinkClick}
            fontSize="sm"
          >
            Link
          </Button>

          <Button
            size={{ base: "sm", md: "md" }}
            h={{ base: "32px", md: "36px" }}
            px={{ base: 3, md: 4 }}
            border="2px solid black"
            borderRadius="full"
            bg="#FFC3A5"
            boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
            _hover={{
              bg: "#FF8866",
              boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
              transform: "scale(1.02)",
            }}
            transition="all 0.2s ease-in-out"
            onClick={onContactOpen}
            fontSize="sm"
          >
            Contato
          </Button>

          {visitingOwnProfileAndAuth && (
            <Button
              size={{ base: "sm", md: "md" }}
              h={{ base: "32px", md: "36px" }}
              px={{ base: 3, md: 4 }}
              border="2px solid black"
              borderRadius="full"
              bg="#FFC3A5"
              boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
              _hover={{
                bg: "#FF8866",
                boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
                transform: "scale(1.02)",
              }}
              transition="all 0.2s ease-in-out"
              fontSize="sm"
            >
              Doações
            </Button>
          )}
        </HStack>

        {/* Divider */}
        <Divider borderColor="gray.400" borderWidth="1px" />

        {/* Navigation Tabs */}
        <Flex
          direction={{ base: "column", sm: "row" }}
          w="100%"
          justify={{ base: "center", md: "space-around" }}
          align="stretch"
          gap={{ base: 2, sm: 0 }}
        >
          {tabs.map((tab) => (
            <VStack key={tab} spacing={0} flex={{ base: "none", sm: 1 }} w={{ base: "100%", sm: "auto" }}>
              <Button
                onClick={() => setActive(tab as Tab)}
                variant="ghost"
                w="100%"
                h="auto"
                py={2}
                _hover={{ bg: "gray.50" }}
                _active={{ bg: "gray.100" }}
              >
                <Text
                  fontSize="md"
                  fontWeight={activeTab === tab ? "bold" : "normal"}
                  color="black"
                >
                  {tab}
                </Text>
              </Button>
              {activeTab === tab && (
                <Box h="2px" bg="#E89871" w="100%" />
              )}
            </VStack>
          ))}
        </Flex>
      </Flex>

      {/* Contact Modal */}
      <Modal isOpen={isContactOpen} onClose={onContactClose} isCentered>
        <ModalOverlay />
        <ModalContent mx={4} bg="white" boxShadow="xl" border="1px solid" borderColor="gray.200">
          <ModalHeader>
            <Heading size={{ base: "md", md: "lg" }}>Contato</Heading>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <Stack spacing={4}>
              <Box>
                <Input
                  value={userProfile.publicEmail}
                  isReadOnly
                  placeholder="Email"
                  size="md"
                  border="2px solid black"
                />
              </Box>
              <Button
                bg="orange.400"
                color="white"
                size="md"
                _hover={{ bg: "orange.500" }}
                onClick={onCopyEmail}
              >
                {hasCopiedEmail ? 'Copiado' : 'Copiar Email'}
              </Button>

              <Box>
                <Input
                  value={userProfile.publicPhone}
                  isReadOnly
                  placeholder="Telefone"
                  size="md"
                  border="2px solid black"
                />
              </Box>
              <Button
                bg="orange.400"
                color="white"
                size="md"
                _hover={{ bg: "orange.500" }}
                onClick={onCopyPhone}
              >
                {hasCopiedPhone ? 'Copiado' : 'Copiar Telefone'}
              </Button>
            </Stack>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Share Link Modal */}
      <Modal isOpen={isLinkOpen} onClose={onLinkClose} isCentered>
        <ModalOverlay />
        <ModalContent mx={4} bg="white" boxShadow="xl" border="1px solid" borderColor="gray.200">
          <ModalHeader>
            <Heading size={{ base: "md", md: "lg" }}>Compartilhar página</Heading>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <Stack spacing={4}>
              <Box>
                <Input
                  value={linkValue}
                  isReadOnly
                  placeholder="Link"
                  size="md"
                  border="2px solid black"
                />
              </Box>
              <Button
                bg="orange.400"
                color="white"
                size="md"
                _hover={{ bg: "orange.500" }}
                onClick={onCopyLink}
              >
                {hasCopiedLink ? 'Copiado' : 'Copiar Link'}
              </Button>
            </Stack>
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Unauthenticated Donate Modal */}
      <Modal isOpen={isDonateOpen} onClose={onDonateClose} isCentered>
        <ModalOverlay />
        <ModalContent mx={4} bg="white" boxShadow="xl" border="1px solid" borderColor="gray.200">
          <ModalHeader>
            <Center>
              <Heading size={{ base: "md", md: "lg" }}>Deseja doar?</Heading>
            </Center>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <Stack spacing={4}>
              <VStack spacing={2}>
                <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="bold" textAlign="center">
                  Cadastre-se primeiro!
                </Text>
              </VStack>

              <Button
                color="black"
                size="md"
                bg="#E6B89C"
                _hover={{ bg: "#FFB999" }}
                onClick={() => console.log('Navigate to donor sign up')}
              >
                Cadastre-se
              </Button>
            </Stack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Container>
  );
}

export default MissionaryHeader;