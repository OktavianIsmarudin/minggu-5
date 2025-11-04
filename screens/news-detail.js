import { Heading, Text, Image, Box } from "native-base";
import { Header } from "../components";
import { ScrollView } from "react-native";

const NewsDetail = ({ route }) => {
    // Get the params
    const params = route?.params?.item || {};

    return (
        <ScrollView style={{ flex: 1 }}>
            <Header title={"News"} withBack={true} />

            {/* Image */}
            {params.image ? (
                <Image
                    source={{ uri: params.image }}
                    alt="News Image"
                    resizeMode="cover"
                    style={{ width: '100%', height: 220 }}
                />
            ) : null}

            <Box p={4}>
                {/* Date */}
                {params.date ? (
                    <Text fontSize="xs" color="gray.500" mb={2}>
                        {params.date}
                    </Text>
                ) : null}

                {/* Title */}
                {params.title ? (
                    <Heading size="md" mb={3}>
                        {params.title}
                    </Heading>
                ) : (
                    <Heading size="md" mb={3}>
                        News Detail
                    </Heading>
                )}

                {/* Divider */}
                <Box
                    style={{ width: '100%', height: 1, backgroundColor: '#ddd', marginVertical: 10 }}
                />

                {/* Content */}
                {params.content ? (
                    <Text fontSize="sm" lineHeight={20}>
                        {params.content}
                    </Text>
                ) : (
                    <Text fontSize="sm">No content available.</Text>
                )}
            </Box>
        </ScrollView>
    );
};

export default NewsDetail;