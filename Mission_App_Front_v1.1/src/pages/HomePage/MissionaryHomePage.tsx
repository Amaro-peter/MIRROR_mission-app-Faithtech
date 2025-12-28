import React from 'react';
import {
    Box,
    Container,
    Divider,
    Flex,
    Stack,
    useBreakpointValue,
    Text,
} from '@chakra-ui/react';
import HomePageFooter from '../../components/HomePageFooter/HomePageFooter';
import MissionaryHeader from '../../components/MissionaryHeader/MissionaryHeader';
import MyWork from '../../components/MissionaryProject/MissionaryProject';

// Minimal stubs for missing components so the page renders until you refactor others.

const SelectPostTypeSkeleton: React.FC = () => (
    <Box bg="gray.100" p={4} borderRadius="md">
        <Text>Loading post selector...</Text>
    </Box>
);

const SelectPostType: React.FC<{ myPosts: string; handleSelectionPostTabClick: (tab: string) => void }> = ({ myPosts, handleSelectionPostTabClick }) => (
    <Flex as="nav" gap={3} align="center">
        <Box as="button" onClick={() => handleSelectionPostTabClick('Meu feed')}>{myPosts === 'Meu feed' ? '● ' : ''}Meu feed</Box>
        <Box as="button" onClick={() => handleSelectionPostTabClick('Feed de amigos')}>{myPosts === 'Feed de amigos' ? '● ' : ''}Feed de amigos</Box>
    </Flex>
);

const NewPost: React.FC = () => (
    <Box bg="white" p={4} borderRadius="md">
        <Text>New Post</Text>
    </Box>
);

const ProfilePostsSkeleton: React.FC = () => (
    <Box bg="gray.50" p={4} borderRadius="md" mb={3}>
        <Text>Loading post...</Text>
    </Box>
);

const ProfilePosts: React.FC = () => (
    <Box bg="white" p={4} borderRadius="md">
        <Text>Profile posts list</Text>
    </Box>
);

const FeedPosts: React.FC = () => (
    <Box bg="white" p={4} borderRadius="md">
        <Text>Friends feed posts</Text>
    </Box>
);

type Tab = 'Projeto' | 'Postagens';

const DEFAULT_TAB: Tab = 'Projeto';

function MissionaryHomePage() {
    // Minimal local state to make the page renderable
    const [activeTab, setActiveTab] = React.useState<Tab>(DEFAULT_TAB);
    const [unauthenticated] = React.useState(false);
    const [isLoading] = React.useState(false);
    const [isFetching] = React.useState(false);
    const [myPosts, setMyPosts] = React.useState<'Meu feed' | 'Feed de amigos'>('Meu feed');
    const visitingOwnProfileAndAuth = true; // show interactive parts for now

    const handleSelectionPostTabClick = (tab: string) => {
        setMyPosts(tab === 'Feed de amigos' ? 'Feed de amigos' : 'Meu feed');
    };

    return (
        <>
            <Flex
                direction="column"
                flex={1}
                width="100%"
                minH="0"
                mt={{ base: 3, md: 4 }}
            >
                <Flex
                    bg="#FFEFE759"
                    flex="1"
                    width="100%"
                    direction="column"
                    minH="0"
                    align="stretch"
                    px={{ base: 3, md: 0 }}
                >
                    <Container
                        maxW="container.lg"
                        flex="1"
                        p={0}
                        overflow="hidden"
                        minH="0"
                    >
                        <Stack spacing={{ base: 4, md: 6 }} width="100%" align="stretch">
                            {/* Header */}
                            <Box flex={{ base: 'none', md: 2 }} mt={{ base: 6, md: 10 }} w="100%">
                                <MissionaryHeader 
                                    unauthenticated={unauthenticated} 
                                    defaultActiveTab={activeTab}
                                    onTabChange={(tab) => setActiveTab(tab)}
                                />
                            </Box>

                            {/* Post type selector (only when on Postagens and visiting own profile) */}
                            {activeTab === 'Postagens' && visitingOwnProfileAndAuth ? (
                                <Box w="100%">
                                    {(isLoading || isFetching) && <SelectPostTypeSkeleton />}
                                    {!isLoading && !isFetching && (
                                        <SelectPostType myPosts={myPosts} handleSelectionPostTabClick={handleSelectionPostTabClick} />
                                    )}
                                </Box>
                            ) : null}

                            {/* Main sections: Impact Project / NewPost */}
                            <Box w="100%">
                                {activeTab === 'Projeto' && unauthenticated && <MyWork unauthenticated={unauthenticated} />}
                                {activeTab === 'Projeto' && !unauthenticated && <MyWork />}
                                {activeTab === 'Postagens' && visitingOwnProfileAndAuth && <NewPost />}
                            </Box>

                            {/* Posts listing */}
                            {activeTab === 'Postagens' && visitingOwnProfileAndAuth ? (
                                <>
                                    {/* Skeletons for both feed types */}
                                    {(isLoading || isFetching) && myPosts === 'Meu feed' &&
                                        [0, 1, 2, 3].map((_, idx) => <ProfilePostsSkeleton key={`skeleton-${idx}`} />)}

                                    {(isLoading || isFetching) && myPosts === 'Feed de amigos' &&
                                        [0, 1, 2, 3].map((_, idx) => <ProfilePostsSkeleton key={`skeleton-f-${idx}`} />)}

                                    {/* Actual lists */}
                                    {!isLoading && !isFetching && myPosts === 'Meu feed' && (
                                        <Box w="100%">
                                            <ProfilePosts />
                                        </Box>
                                    )}

                                    {!isLoading && !isFetching && myPosts === 'Feed de amigos' && (
                                        <Box w="100%">
                                            <FeedPosts />
                                        </Box>
                                    )}
                                </>
                            ) : (
                                <>
                                    {(isLoading || isFetching) && activeTab === 'Postagens' &&
                                        [0, 1, 2, 3].map((_, idx) => <ProfilePostsSkeleton key={`skeleton-${idx}`} />)}

                                    {!isLoading && !isFetching && activeTab === 'Postagens' && <ProfilePosts />}
                                </>
                            )}
                        </Stack>
                    </Container>

                    <Divider w="full" h="2px" bg="gray.200" mt={{ base: 8, md: 10 }} />

                    <Box as="footer" py={{ base: 4, md: 6 }}>
                        <HomePageFooter />
                    </Box>
                </Flex>
            </Flex>
        </>
    );
}

export default MissionaryHomePage;