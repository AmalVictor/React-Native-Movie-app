import { View, Text, Image, TouchableOpacity } from "react-native";

import { icons } from "@/constants/icons";

interface Props {
    placeholder: string;
    onPress?: () => void;
}

const SearchBar = ({ placeholder, onPress }: Props) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.7}
            className="flex-row items-center bg-dark-200 rounded-full px-5 py-4"
        >
            <Image
                source={icons.search}
                className="w-5 h-5"
                resizeMode="contain"
                tintColor="#AB8BFF"
            />
            <Text className="flex-1 ml-2 text-gray-600">{placeholder}</Text>
        </TouchableOpacity>
    );
};

export default SearchBar;
