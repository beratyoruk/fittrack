import { Ionicons } from '@expo/vector-icons';

import {
    useActivities,
} from '../../hooks/useFitTrack';

import { enUzunSeri } from '../../constants/badges';

import {
    sureFormatla,
    sayiFormatla,
} from '../../utils/calculations';

import {
    Sayfa,
    Baslik,
    Yazi,
    Kart,
    Yukleniyor,
} from '../../components/UI';

import { COLORS } from '../../constants/theme';

// Görev 3 – Kişisel rekorlar
function enBuyuk(activities, field) {
    return activities.reduce(
        (best, item) =>
            !best || (item[field] || 0) > (best[field] || 0)
                ? item
                : best,
        null
    );
}

function enYuksekGun(activities) {
    const days = {};

    for (const item of activities) {
        if (!item.date) continue;

        days[item.date] =
            (days[item.date] || 0) + (item.steps || 0);
    }

    return Object.entries(days).reduce(
        (best, [date, steps]) =>
            steps > best.steps ? { date, steps } : best,
        { date: null, steps: 0 }
    );
}

function RekorKart({ icon, label, value, detail, color }) {
    return (
        <Kart style={{ backgroundColor: color }}>

            <Ionicons
                name={icon}
                size={28}
                color={COLORS.primary}
            />

            <Yazi>{label}</Yazi>

            <Yazi bold style={{ fontSize: 28 }}>
                {value}
            </Yazi>

            {detail && <Yazi>{detail}</Yazi>}

        </Kart>
    );
}

export default function Rekorlar() {
    const {
        data: activities,
        loading,
        error,
    } = useActivities();

    if (loading) return <Yukleniyor />;

    const longest = enBuyuk(activities, 'duration');
    const farthest = enBuyuk(activities, 'distance');
    const bestDay = enYuksekGun(activities);
    const streak = enUzunSeri(activities);

    return (
        <Sayfa>

            <Baslik>Kişisel rekorlarım</Baslik>

            <Yazi>
                Kaydettiğin aktivitelerdeki en iyi sonuçların.
            </Yazi>

            {error && (
                <Yazi style={{ color: COLORS.danger }}>
                    Aktivite kayıtları yüklenemedi.
                </Yazi>
            )}

            {activities.length === 0 ? (
                <Kart>
                    <Yazi>
                        Henüz aktivite kaydı yok. İlk aktiviteni
                        kaydederek rekorlarını oluşturabilirsin.
                    </Yazi>
                </Kart>
            ) : (
                <>
                    <RekorKart
                        icon="time-outline"
                        label="En uzun süreli aktivite"
                        value={sureFormatla(longest.duration || 0)}
                        detail={`${longest.type} · ${longest.date}`}
                        color={COLORS.lavender}
                    />

                    <RekorKart
                        icon="navigate-outline"
                        label="En uzun mesafe"
                        value={`${Number(
                            farthest.distance || 0
                        ).toFixed(2)} km`}
                        detail={`${farthest.type} · ${farthest.date}`}
                        color={COLORS.blue}
                    />

                    <RekorKart
                        icon="footsteps-outline"
                        label="En yüksek günlük adım"
                        value={`${sayiFormatla(bestDay.steps)} adım`}
                        detail={bestDay.date}
                        color={COLORS.rose}
                    />

                    <RekorKart
                        icon="flame-outline"
                        label="En uzun aktivite serisi"
                        value={`${streak} gün`}
                        detail="Arka arkaya aktivite kaydedilen gün sayısı"
                        color={COLORS.peach}
                    />
                </>
            )}

        </Sayfa>
    );
}
