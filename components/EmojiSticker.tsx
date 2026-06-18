import { Image } from 'react-native';
// 1. O import continua o mesmo
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring, // Adicionamos 'withSpring' para o aumento ser suave
} from 'react-native-reanimated';

type Props = {
  imageSize: number;
  stickerSource: any;
};

export default function EmojiSticker({ imageSize, stickerSource }: Props) {
  // --- VARIÁVEIS DO ARRASTO (Já existiam) ---
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const contextX = useSharedValue(0);
  const contextY = useSharedValue(0);

  // --- NOVA VARIÁVEL: Escala (Tamanho) ---
  // Começa com 1 (tamanho normal)
  const scaleImage = useSharedValue(1);

  // --- GESTO DO ARRASTO (Já existia) ---
  const pan = Gesture.Pan()
    .onStart(() => {
      contextX.value = translateX.value;
      contextY.value = translateY.value;
    })
    .onUpdate((event) => {
      translateX.value = event.translationX + contextX.value;
      translateY.value = event.translationY + contextY.value;
    });

  // --- NOVO GESTO: Duplo Toque ---
  const doubleTap = Gesture.Tap()
    .numberOfTaps(2) // Define que precisa de 2 toques (duplo clique)
    .onEnd(() => {
      // Se o tamanho atual for 1, aumentamos para 2 (dobro)
      if (scaleImage.value === 1) {
        // 'withSpring' faz o aumento ter aquela "mola" suave
        scaleImage.value = withSpring(2); 
      } else {
        // Se já estiver grande, voltamos para o tamanho normal (1)
        scaleImage.value = withSpring(1);
      }
    });

  // --- COMBINANDO OS GESTOS ---
  // Dizemos para o GestureDetector que queremos escutar TANTO o arrasto QUANTO o duplo toque
  const combinedGestures = Gesture.Simultaneous(pan, doubleTap);

  // --- ESTILO ANIMADO ATUALIZADO ---
  const containerStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        // ADICIONAMOS AQUI A ESCALA
        { scale: scaleImage.value }, 
      ],
    };
  });

  return (
    // 6. Trocamos o gesto simples pelo combinado
    <GestureDetector gesture={combinedGestures}>
      {/* Mantemos o seu top: -350 aqui */}
      <Animated.View style={[containerStyle, { top: -350 }]}>
        <Image
          source={stickerSource}
          resizeMode="contain"
          style={{ width: imageSize, height: imageSize }}
        />
      </Animated.View>
    </GestureDetector>
  );
}