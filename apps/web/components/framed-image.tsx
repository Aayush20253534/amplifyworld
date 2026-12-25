import Image, { type ImageProps } from "next/image";
// Intrinsic sizes read from the original WebP file headers.
const intrinsic: Record<string, readonly [number,number]> = {
  "/design/artwork/editorial-strategy-640.webp": [
    640,
    336
  ],
  "/design/brand/logo-emblem.webp": [
    640,
    388
  ],
  "/design/about/earth-beauty-1200.webp": [
    1200,
    1200
  ],
  "/portfolio/style-club.webp": [
    900,
    506
  ],
  "/portfolio/big-mos.webp": [
    900,
    506
  ],
  "/portfolio/bar-code.webp": [
    900,
    506
  ],
  "/portfolio/casa-de-grande.webp": [
    900,
    506
  ],
  "/portfolio/ignited-brains.webp": [
    900,
    506
  ],
  "/portfolio/rovauto.webp": [
    900,
    506
  ],
  "/portfolio/lotus-family-dental.webp": [
    900,
    506
  ],
  "/portfolio/vriddhi-interior.webp": [
    405,
    720
  ],
  "/portfolio/reels/style.webp": [
    432,
    768
  ],
  "/portfolio/reels/mealoney.webp": [
    432,
    768
  ],
  "/portfolio/reels/rouche.webp": [
    432,
    768
  ],
  "/portfolio/reels/lavida.webp": [
    432,
    768
  ],
  "/portfolio/reels/barcode.webp": [
    432,
    768
  ],
  "/portfolio/reels/casa.webp": [
    432,
    768
  ],
  "/portfolio/reels/fish.webp": [
    432,
    768
  ],
  "/portfolio/reels/hunger.webp": [
    432,
    768
  ]
};
type Props = Omit<ImageProps,"src"|"fill"|"width"|"height"> & {src:string};
export function FramedImage({src,style,...props}:Props){
 const size=intrinsic[src];
 if(!size) return <Image {...props} src={src} fill style={style}/>;
 return <Image {...props} src={src} width={size[0]} height={size[1]} style={{position:"absolute",inset:0,width:"100%",height:"100%",...style}}/>;
}
