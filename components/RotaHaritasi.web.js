// Web sürümü: react-native-maps tarayıcıda çalışmadığı için
// rota haritası yerine bilgi kartı gösterilir.
import { Kart, Yazi } from './UI';
import { COLORS } from '../constants/theme';

export default function RotaHaritasi({ route = [] }) {
    return (
        <Kart style={{
            backgroundColor: COLORS.blue,
        }}>
            <Yazi bold>GPS rotası</Yazi>
            <Yazi>
                {route.length
                    ? `${route.length} rota noktası kaydedildi. Harita mobil uygulamada görüntülenir.`
                    : 'Henüz geçerli konum verisi alınmadı.'}
            </Yazi>
        </Kart>
    );
}
