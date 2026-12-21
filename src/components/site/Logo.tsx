import { Link } from "@tanstack/react-router";
import logoAsset from "../../assets/altamed-logo.png.asset.json";
import whiteLogoAsset from "../../assets/altamed-logo-branca-real.png.asset.json";
import { srcSetCdn } from "@/lib/site-seo";

export const LOGO_URL = logoAsset.url;

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`brand ${light ? "brand-light" : ""}`} aria-label="Grupo Altamed — início">
      <img
        src={light ? whiteLogoAsset.url : logoAsset.url}
        srcSet={srcSetCdn(light ? whiteLogoAsset.url : logoAsset.url, light ? [230, 458] : [380, 760, 1516])}
        sizes={light ? "210px" : "(max-width: 600px) 150px, 188px"}
        alt="Grupo Altamed Saúde Ocupacional"
        width={light ? 458 : 1516}
        height={light ? 112 : 338}
        decoding="async"
      />
    </Link>
  );
}
