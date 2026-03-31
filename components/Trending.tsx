import { useVideoPlayer, VideoView } from "expo-video"; // 👈 New imports
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import * as Animatable from "react-native-animatable";

import { icons } from "../constants";

const zoomIn = {
  0: { scale: 0.9 },
  1: { scale: 1 },
};

const zoomOut = {
  0: { scale: 1 },
  1: { scale: 0.9 },
};

const TrendingItem = ({ activeItem, item }) => {
  const [play, setPlay] = useState(false);

  // 1. Initialize the new Expo Video Player
  // Passing null when not playing saves massive amounts of memory in horizontal lists!
  const player = useVideoPlayer(play ? item.video : null, (player) => {
    player.loop = false;
  });

  // 2. Listen for the video finishing
  useEffect(() => {
    // 1. If 'play' becomes true, command the player to play!
    if (play) {
      player.play();
    }

    // 2. Keep our listener for when the video finishes
    const subscription = player.addListener("playToEnd", () => {
      setPlay(false);
    });

    return () => {
      subscription.remove();
    };
  }, [play, player]); // 👈 Make sure to add 'play' to the dependency array

  return (
    <Animatable.View
      className="mr-5"
      animation={activeItem === item.$id ? zoomIn : zoomOut}
      duration={500}
    >
      {play ? (
        // 3. Replace <Video> with <VideoView>
        <VideoView
          player={player}
          className="w-52 h-72 rounded-[33px] mt-3 bg-white/10"
          contentFit="contain" // Replaces ResizeMode.CONTAIN
          nativeControls={true} // Replaces useNativeControls
          // 💡 Quick tip: If NativeWind (className) struggles to style this brand new
          // component, you can uncomment the standard style prop below:
          style={{
            width: 208,
            height: 288,
            borderRadius: 33,
            marginTop: 12,
            backgroundColor: "rgba(255,255,255,0.1)",
          }}
        />
      ) : (
        <TouchableOpacity
          className="relative flex justify-center items-center"
          activeOpacity={0.7}
          onPress={() => setPlay(true)}
        >
          <ImageBackground
            source={{
              uri: item.thumbnail,
            }}
            className="w-52 h-72 rounded-[33px] my-5 overflow-hidden shadow-lg shadow-black/40"
            resizeMode="cover"
          />

          <Image
            source={icons.play}
            className="w-12 h-12 absolute"
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}
    </Animatable.View>
  );
};

const Trending = ({ posts }) => {
  const [activeItem, setActiveItem] = useState(posts[0]);

  const viewableItemsChanged = ({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveItem(viewableItems[0].key);
    }
  };

  return (
    <FlatList
      data={posts}
      horizontal
      keyExtractor={(item) => item.$id}
      renderItem={({ item }) => (
        <TrendingItem activeItem={activeItem} item={item} />
      )}
      onViewableItemsChanged={viewableItemsChanged}
      viewabilityConfig={{
        itemVisiblePercentThreshold: 70,
      }}
      contentOffset={{ x: 170 }}
    />
  );
};

export default Trending;
