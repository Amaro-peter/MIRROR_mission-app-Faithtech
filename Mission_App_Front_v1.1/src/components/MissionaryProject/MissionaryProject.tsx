import { useState, type FC } from 'react';
import {
    Box,
    Button,
    Container,
    Flex,
    Grid,
    GridItem,
    Heading,
    Image,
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
    Spinner,
} from '@chakra-ui/react';

/**
 * Simplified, always-rendering MyWork component.
 * Removed external hooks and complex logic so layout displays while app is rebuilt.
 */

const FALLBACK_IMAGE =
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675"><rect width="100%" height="100%" fill="%23EEE"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="32" fill="%23999">Sem imagem disponível</text></svg>';

type Project = {
    title?: string;
    description?: string;
    publicPhoto?: string;
    publicYoutubeLink?: string;
};

const DEFAULT_PROJECT: Project = {
    title: 'Projeto ainda a ser definido',
    description:
        'Descrição ainda a ser definida. Este texto é apenas um placeholder para visualização do layout enquanto a lógica real é reconstruída.',
    publicPhoto: '',
    publicYoutubeLink: '',
};

const MyWork: FC<{ unauthenticated?: boolean }> = ({ unauthenticated = false }) => {
    // Minimal local state to control simple UI pieces
    const [isLinkOpen, setIsLinkOpen] = useState(false);
    const [isUnauthDonateOpen, setIsUnauthDonateOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const userProject = DEFAULT_PROJECT;
    const hasImage = Boolean(userProject.publicPhoto && userProject.publicPhoto.trim());
    const linkValue = typeof window !== 'undefined' ? window.location.href : 'https://example.local/';

    const handleCopyLink = async () => {
        try {
            if (navigator?.clipboard?.writeText) {
                await navigator.clipboard.writeText(linkValue);
            }
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <Container maxW="container.lg" py={4}>
            <Box
                bg="white"
                color="black"
                borderRadius="md"
                border="1px solid"
                borderColor="gray.200"
                boxShadow="sm"
                p={{ base: 4, md: 6 }}
                mx="auto"
            >
                <Flex justify="space-between" align={"center"} mb={4} flexDir={{ base: 'column', md: 'row' }} gap={2}>
                    <Heading as="h3" size="md" fontFamily="Inter, sans-serif">
                        Projeto de impacto
                    </Heading>

                    <Button
                        size={{ base: 'sm', md: 'md' }}
                        border="2px solid"
                        borderColor="black"
                        borderRadius="full"
                        bg="#FFC3A5"
                        boxShadow="0 0 10px rgba(255, 185, 153, 0.5)"
                        w={{ base: "50%", md: "auto" }}
                        _hover={{
                            bg: "#FF8866",
                            boxShadow: "0 0 15px rgba(255, 185, 153, 0.8)",
                            transform: "scale(1.02)",
                        }}
                        onClick={() => {
                            /* placeholder edit action */
                        }}
                        aria-label="Editar projeto"
                    >
                        Editar
                    </Button>
                </Flex>

                <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={{ base: 4, md: 6 }} alignItems="start">
                    <GridItem>
                        <Stack spacing={4}>
                            {hasImage ? (
                                <Image
                                    src={userProject.publicPhoto}
                                    alt={userProject.title ?? 'Imagem do projeto'}
                                    objectFit="cover"
                                    width="100%"
                                    borderRadius="md"
                                    loading="lazy"
                                    fallback={
                                        <Flex height="240px" align="center" justify="center">
                                            <Spinner />
                                        </Flex>
                                    }
                                />
                            ) : (
                                <Box
                                    bg="gray.50"
                                    height={{ base: '200px', md: '280px' }}
                                    borderRadius="md"
                                    display="flex"
                                    alignItems="center"
                                    justifyContent="center"
                                >
                                    <Image src={FALLBACK_IMAGE} alt="fallback" maxW="100%" maxH="100%" />
                                </Box>
                            )}

                            {userProject.publicYoutubeLink ? (
                                <AspectRatio ratio={16 / 9} width="100%">
                                    <iframe
                                        src={userProject.publicYoutubeLink}
                                        title={userProject.title ?? 'Vídeo do projeto'}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                    />
                                </AspectRatio>
                            ) : null}
                        </Stack>
                    </GridItem>

                    <GridItem>
                        <Stack spacing={4}>
                            <Box>
                                <Text fontSize={{ base: 'lg', md: 'xl' }} fontWeight="semibold" fontFamily="Inter, sans-serif">
                                    {userProject.title}
                                </Text>
                            </Box>

                            <Box>
                                <Text fontSize="md" lineHeight="tall" whiteSpace="pre-wrap" textAlign="justify">
                                    {userProject.description}
                                </Text>
                            </Box>

                            <Flex gap={3} wrap="wrap" mt={2}>
                                <Button
                                    size="sm"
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
                                    size="sm"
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
                                    onClick={() => setIsLinkOpen(true)}
                                >
                                    Link
                                </Button>
                            </Flex>
                        </Stack>
                    </GridItem>
                </Grid>
            </Box>

            <Modal isOpen={isLinkOpen} onClose={() => setIsLinkOpen(false)} isCentered>
                <ModalOverlay />
                <ModalContent mx={3}>
                    <ModalHeader>Compartilhar página</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <Stack spacing={4} w="full" maxW="md" p={4}>
                            <Input value={linkValue} isReadOnly placeholder="Link" size="md" border="2px solid" borderColor="black" />
                            <Button bg="orange.400" color="white" w="full" _hover={{ bg: 'orange.500' }} onClick={handleCopyLink}>
                                {copied ? 'Copiado' : 'Copiar Link'}
                            </Button>
                        </Stack>
                    </ModalBody>
                </ModalContent>
            </Modal>

            <Modal isOpen={isUnauthDonateOpen} onClose={() => setIsUnauthDonateOpen(false)} isCentered>
                <ModalOverlay />
                <ModalContent mx={3}>
                    <ModalHeader>Deseja doar?</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <Stack spacing={4} w="full" maxW="md" p={4} align="center">
                            <Heading size="md">Cadastre-se primeiro!</Heading>
                            <Text fontSize="md" textAlign="center">
                                Crie uma conta para poder apoiar esta missão.
                            </Text>
                            <Button color="black" w="full" bg="#E6B89C" _hover={{ bg: '#FFB999' }} onClick={() => {}}>
                                Cadastre-se
                            </Button>
                        </Stack>
                    </ModalBody>
                </ModalContent>
            </Modal>
        </Container>
    );
};

export default MyWork;