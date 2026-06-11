import { useState } from 'react';
import { FlatList, Image, Platform, Pressable, StyleSheet } from 'react-native';

type Props = {
  onSelect: (image: any) => void;
  onCloseModal: () => void;
};

export default function EmojiList({ onSelect, onCloseModal }: Props) {
  const [emoji] = useState([
        { uri: 'https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f37f.png' }, // 🍿 Pipoca
        { uri: 'https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f3ac.png' }, // 🎬 Claquete
        { uri: 'https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f3a5.png' }, // 🎥 Câmera
        { uri: 'https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f4fa.png' }, // 📺 TV
        { uri: 'https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/2b50.png' },  // ⭐ Estrela
        { uri: 'https://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/72x72/1f6cb.png' }, // 🛋️ Sofá
    ]);

  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={Platform.OS === 'web'}
      data={emoji}
      contentContainerStyle={styles.listContainer}
      renderItem={({ item, index }) => (
        <Pressable
          onPress={() => {
            onSelect(item);
            onCloseModal();
          }}>
          <Image source={item} key={index} style={styles.image} />
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  image: {
    width: 100,
    height: 100,
    marginRight: 20,
  },
});