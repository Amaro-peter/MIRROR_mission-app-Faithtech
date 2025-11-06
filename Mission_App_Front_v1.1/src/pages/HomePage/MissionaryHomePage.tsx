import { 
    Box, 
    Container, 
    Divider, 
    Flex, 
    Skeleton, 
    SkeletonCircle, 
    useToast, 
    VStack, 
    Stack, 
    useBreakpointValue, 
    Text, 
    Link as ChakraLink 
} from '@chakra-ui/react';
import MissionaryHeader from '../../components/MissionaryHeader/MissionaryHeader';
import HomePageFooter from '../../components/HomePageFooter/HomePageFooter';


function MissionaryHomePage() {
    const toastId = 'error-toast';
    {/*const {isLoading, userProfile} = useGetUserProfileByUsername(username);
    const {activeTab, setActiveTab, myPosts, setMyPosts, resetTabs, setInitialTab, shouldResetTabs, setShouldResetTabs} = useTab();
    const toast = useToast();
    const authUser = useAuth();
    const userNotFound = !isLoading && !userProfile;
    const { setPostsData } = useContext(PostDataContext);
    const { isFetching, fetchPostCount } = useFetchPostCount();

    const isPageInitialized = useRef(false);

    const { previousPath } = usePreviousPath();
    const isComingFromCreatePost = previousPath?.includes('/CreatePost');

    useEffect(() => {
        const initializeData = async () => {
        setPostsData([]);
        localStorage.removeItem("postCount");
        localStorage.removeItem("hasVisitedMeuFeed");
        localStorage.removeItem("loadMoreData");
        localStorage.removeItem("hasMore");
        localStorage.removeItem("noPosts");
        localStorage.removeItem("lastDocId");
        await fetchPostCount(userProfile);
        };
    
        if(!isLoading && userProfile && !isPageInitialized.current && !isComingFromCreatePost) {
        isPageInitialized.current = true;
        initializeData();
        }
    }, [isLoading]);

    useEffect(() => {
        if(shouldResetTabs) {
        setInitialTab('Projeto');
        resetTabs();
        }
        setShouldResetTabs(true);
    }, [shouldResetTabs]);

    if(userNotFound) {
        return <UserNotFound />;
    }

    const visitingOwnProfileAndAuth = authUser && authUser.uid === userProfile.uid;

    const handleSelectionPostTabClick = (tab) => {
        setMyPosts(tab);
    };

    const handleTabClick = (tab) => {
        setActiveTab(tab);
    };

    if(errorMessage !== null) {
        if(!toast.isActive(toastId)) {
        toast({
            id: toastId,
            title: "Erro",
            description: errorMessage,
            status: "error",
            duration: 5000,
            isClosable: true,
            position: "top"
        });
        }
    }*/}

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
                    bg= "#CFCAC2"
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
                                    unauthenticated={false}
                                />
                            </Box>
                        </Stack>
                    </Container>

                    <Box as="footer" py={{ base: 4, md: 6 }}>
                        <HomePageFooter />
                    </Box>
                </Flex>
            </Flex>
        </>
    );
}

export default MissionaryHomePage;