import { useState, type FC } from 'react';
import {
    Box,
    Button,
    Container,
    Flex,
    Grid,
    GridItem,
    Heading,
    Text,
    Stack,
    AspectRatio,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalCloseButton,
    ModalBody,
    Input,
    Link,
} from '@chakra-ui/react';
// Import Zoom component and styles
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

const FALLBACK_IMAGE =
    '/public/default_test_img.webp';

type Project = {
    title?: string;
    description?: string;
    publicPhoto?: string;
    publicYoutubeLink?: string;
};

const DEFAULT_PROJECT: Project = {
    title: 'Projeto ainda a ser definido',
    description:
        'Descrição ainda a ser definida. Este texto é apenas um placeholder para visualização do layout enquanto a lógica real é reconstruída. Este é um exemplo de texto longo para testar a funcionalidade de "Ler mais". Se o texto ultrapassar trezentos e cinquenta caracteres, ele será truncado automaticamente para manter a interface limpa e organizada, permitindo que o usuário escolha expandir o conteúdo se desejar ler todos os detalhes do projeto missionário.',
    publicPhoto: '',
    publicYoutubeLink: '',
};

const MissionaryProject: FC<{ unauthenticated?: boolean; project?: Project }> = ({ 
    unauthenticated = false,
    project = DEFAULT_PROJECT 
}) => {
    const [isLinkOpen, setIsLinkOpen] = useState(false);
    const [isUnauthDonateOpen, setIsUnauthDonateOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    
    // Feature: Read More State
    const [isExpanded, setIsExpanded] = useState(false);

    const userProject = project;
    const hasImage = Boolean(userProject.publicPhoto && userProject.publicPhoto.trim());
    const linkValue = typeof window !== 'undefined' ? window.location.href : 'https://example.local/';

    // Feature: Description Truncation Logic
    const description = userProject.description ?? "";
    const isLongDescription = description.length > 200;
    const displayDescription = (isLongDescription && !isExpanded) 
        ? `${description.substring(0, 200)}...` 
        : description;

    const handleCopyLink = async () => {
        try {
            if (navigator?.clipboard?.writeText) {
                await navigator.clipboard.writeText(linkValue);
            }
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(true);
        }
    };

    return (
        <Container maxW="container.lg" px={{ base: 0, sm: 2 }}>
            <Flex
            w="100%"
            bg="white"
            color="black"
            border="1px solid"
            borderColor="black"
            borderRadius={{ base: 8, md: 12 }}
            p={{ base: 2, sm: 4, md: 6 }}
            boxShadow="lg"
            direction="column"
            mx="auto"
            gap={{ base: 3, md: 4 }}
            >
                {/* Header Section */}
                <Flex justify="space-between" align={"center"} mb={2} flexDir={{ base: 'column', md: 'row' }} gap={2}>
                    <Heading as="h3" size="md" fontFamily="Inter, sans-serif" fontWeight="900">
                        Projeto de impacto
                    </Heading>

                    {!unauthenticated && (
                        <Button
                            size="md"
                            w={{ base: '50%', md: 'auto' }}
                            border="2px solid"
                            borderColor="black"
                            borderRadius="full"
                            bg="#FFC3A5"
                            boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
                            _hover={{
                                bg: "#FF8866",
                                boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
                                transform: "scale(1.02)",
                            }}
                            onClick={() => {/* Navigate to edit */}}
                        >
                            Editar
                        </Button>
                    )}
                </Flex>

                <Grid templateColumns={{ base: '1fr', md: '1.2fr 1fr' }} gap={{ base: 6, md: 10 }} alignItems="start">
                    {/* Left Column: Media (Photo & Video) */}
                    <GridItem>
                        <Stack spacing={6}>
                            {hasImage ? (
                                <Zoom>
                                    <img
                                        src={userProject.publicPhoto}
                                        alt={userProject.title ?? 'Imagem do projeto'}
                                        width="100%"
                                        loading="lazy"
                                    />
                                </Zoom>
                            ) : (
                                <Zoom>
                                    <img
                                        src={hasImage ? userProject.publicPhoto : FALLBACK_IMAGE}
                                        alt={userProject.title ?? 'Imagem do projeto'}
                                        style={{
                                            width: "100%",
                                            height: "auto",
                                            borderRadius: "0.25rem",
                                            border: "2px solid #424242ff",
                                            transition: "transform 0.2s",
                                            opacity: hasImage ? 1 : 0.85,
                                            cursor: "pointer",
                                        }}
                                        loading="lazy"
                                        onError={e => { e.currentTarget.src = FALLBACK_IMAGE; }}
                                    />
                                </Zoom>
                            )}

                            {/* Feature: Video below photo */}
                            {userProject.publicYoutubeLink && (
                                <AspectRatio ratio={16 / 9} width="100%" borderRadius="md" overflow="hidden" boxShadow="sm">
                                    <iframe
                                        src={userProject.publicYoutubeLink}
                                        title={userProject.title ?? 'Vídeo do projeto'}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                    />
                                </AspectRatio>
                            )}
                        </Stack>
                    </GridItem>

                    {/* Right Column: Content */}
                    <GridItem>
                        <Stack spacing={5}>
                            <Text fontSize={{ base: 'xl', md: '2xl' }} fontWeight="800" fontFamily="Inter, sans-serif" lineHeight="shorter">
                                {userProject.title}
                            </Text>

                            <Box>
                                <Text fontSize="md" lineHeight="tall" textAlign={"center"} fontWeight={"semibold"} color="black">
                                    {displayDescription}
                                </Text>
                                {/* Feature: Read More / Less Button */}
                                {isLongDescription && (
                                    <Link 
                                        onClick={() => setIsExpanded(!isExpanded)} 
                                        color="blue.600" 
                                        fontWeight="bold" 
                                        fontSize="sm"
                                        mt={1}
                                        display="inline-block"
                                        _hover={{ textDecoration: 'underline' }}
                                    >
                                        {isExpanded ? "Ler menos" : "Ler mais"}
                                    </Link>
                                )}
                            </Box>

                            <Flex gap={3} wrap="wrap" pt={4}>
                                <Button
                                    flex={1}
                                    minW="140px"
                                    border="2px solid"
                                    borderColor="black"
                                    borderRadius="full"
                                    bg="#FFC3A5"
                                    boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
                                    _hover={{
                                        bg: "#FF8866",
                                        boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
                                        transform: "scale(1.02)",
                                    }}
                                    onClick={() => setIsUnauthDonateOpen(true)}
                                >
                                    Apoiar a missão
                                </Button>

                                <Button
                                    size="md"
                                    border="2px solid"
                                    borderColor="black"
                                    borderRadius="full"
                                    px={6}
                                    bg="#FFC3A5"
                                    boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
                                    _hover={{
                                        bg: "#FF8866",
                                        boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
                                        transform: "scale(1.02)",
                                    }}
                                    onClick={() => setIsLinkOpen(true)}
                                >
                                    Link
                                </Button>
                            </Flex>
                        </Stack>
                    </GridItem>
                </Grid>
            </Flex>

            {/* Modals remain the same but with consistent styling */}
            <Modal isOpen={isLinkOpen} onClose={() => setIsLinkOpen(false)} isCentered>
                <ModalOverlay backdropFilter="blur(4px)" />
                <ModalContent mx={3} borderRadius="xl">
                    <ModalHeader borderBottom="1px solid" borderColor="gray.100">Compartilhar página</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody py={6}>
                        <Stack spacing={4}>
                            <Input value={linkValue} isReadOnly size="md" border="2px solid" borderColor="black" focusBorderColor="orange.400" />
                            <Button bg="orange.400" color="white" h="45px" _hover={{ bg: 'orange.500' }} onClick={handleCopyLink}>
                                {copied ? 'Copiado!' : 'Copiar Link'}
                            </Button>
                        </Stack>
                    </ModalBody>
                </ModalContent>
            </Modal>

            <Modal isOpen={isUnauthDonateOpen} onClose={() => setIsUnauthDonateOpen(false)} isCentered>
                <ModalOverlay backdropFilter="blur(4px)" />
                <ModalContent mx={3} borderRadius="xl">
                    <ModalHeader borderBottom="1px solid" borderColor="gray.100">Deseja doar?</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody py={8}>
                        <Stack spacing={4} align="center">
                            <Heading size="md" textAlign="center">Cadastre-se primeiro!</Heading>
                            <Text fontSize="md" textAlign="center" color="gray.600">
                                Crie uma conta para poder apoiar esta missão e acompanhar os impactos.
                            </Text>
                            <Button color="black" w="full" h="45px" bg="#E6B89C" _hover={{ bg: '#FFB999' }} onClick={() => {}}>
                                Cadastre-se agora
                            </Button>
                        </Stack>
                    </ModalBody>
                </ModalContent>
            </Modal>
        </Container>
    );
};

export default MissionaryProject;