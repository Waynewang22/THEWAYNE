import Image from "next/image";
import { productPhoto } from "./menu/catalog";
import Shop from "./menu/shop";

export default function Home() {
  return (
    <div className="shell storefront">
      <section className="hero">
        <div className="hero-copy">
          <h1>Jacket &amp;<br />Eyeglasses</h1>
          <p>A black hooded jacket and dark-frame eyeglasses, available separately.</p>
          <a className="button" href="#products">Shop the look</a>
        </div>
        <div className="hero-photo">
          <Image src={productPhoto} fill sizes="(max-width: 680px) 94vw, 48vw" alt="A person wearing the WAYNE black jacket and dark-frame eyeglasses outdoors" preload />
        </div>
      </section>
      <Shop />
    </div>
  );
}
