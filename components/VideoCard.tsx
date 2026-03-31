import { useVideoPlayer, VideoView } from "expo-video"; // 👈 New imports
import { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { icons } from "../constants";

const VideoCard = ({ title, creator, avatar, thumbnail, video }: any) => {
  const [play, setPlay] = useState(false);

  // 1. Create the player instance
  // By passing 'null' when not playing, we save massive amounts of memory in your FlatList!
  const player = useVideoPlayer(play ? video : null, (player) => {
    player.loop = false;
    player.play(); // Auto-play when the user clicks the thumbnail
  });

  // 2. Listen for the video finishing to close the player
  useEffect(() => {
    const subscription = player.addListener("playToEnd", () => {
      setPlay(false);
    });

    return () => {
      subscription.remove();
    };
  }, [player]);

  return (
    <View className="flex flex-col items-center px-4 mb-14">
      <View className="flex flex-row gap-3 items-start">
        <View className="flex justify-center items-center flex-row flex-1">
          <View className="w-[46px] h-[46px] rounded-lg border border-secondary flex justify-center items-center p-0.5">
            <Image
              source={{ uri: avatar }}
              className="w-full h-full rounded-lg"
              resizeMode="cover"
            />
          </View>

          <View className="flex justify-center flex-1 ml-3 gap-y-1">
            <Text
              className="font-psemibold text-sm text-white"
              numberOfLines={1}
            >
              {title}
            </Text>
            <Text
              className="text-xs text-gray-100 font-pregular"
              numberOfLines={1}
            >
              {creator}
            </Text>
          </View>
        </View>

        <View className="pt-2">
          <Image source={icons.menu} className="w-5 h-5" resizeMode="contain" />
        </View>
      </View>

      {/* 3. Replace <Video> with <VideoView> */}
      {play ? (
        <VideoView
          player={player}
          className="w-full h-60 rounded-xl mt-3"
          contentFit="contain"
          nativeControls={true}
          // Note: If NativeWind (className) struggles to style this new module,
          style={{
            width: "100%",
            height: 240,
            borderRadius: 12,
            marginTop: 12,
          }}
        />
      ) : (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setPlay(true)}
          className="w-full h-60 rounded-xl mt-3 relative flex justify-center items-center"
        >
          <Image
            source={{ uri: thumbnail }}
            className="w-full h-full rounded-xl mt-3"
            resizeMode="cover"
          />

          <Image
            source={icons.play}
            className="w-12 h-12 absolute"
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default VideoCard;
