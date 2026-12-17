import Link from 'next/link';
import { BANNERS_INFO } from '@/data/bannersInfo';

type Props = {
    banners: any;
};
const BASE_IMG = 'https://sistema.congresoedomex.gob.mx/'
// 2 renglones de 4 columnas en escritorio.
const MAX_BANNERS = 8;
export default function BannersHomeSection({ banners } : Props) {
    return (
        <div className="w-layout-grid grid-2">
            {banners?.slice(0, MAX_BANNERS).map((item: any, index: any) => {
                const info = BANNERS_INFO[item?.id];
                const titulo = info?.titulo ?? item?.descripcion;
                const descripcion = info?.descripcion;
                return (
                    <Link key={item?.id ?? index} href={`${item?.url}`} className="banner-card">
                        <img src={`${BASE_IMG}/${item?.fotos[0].path}`} loading="lazy" alt={titulo ?? ''} className="image-13 banner-info" />
                        <div className="banner-card-body">
                            {titulo && <h5 className="banner-card-title">{titulo}</h5>}
                            {descripcion && <p className="banner-card-desc">{descripcion}</p>}
                        </div>
                    </Link>
                );
            })}
        </div>
    )
}
