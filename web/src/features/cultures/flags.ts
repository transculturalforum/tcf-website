// The countries each culture's "Location" fact names, shown as flags. A flag marks a place on the
// card, not who belongs to the culture. Flags: flag-icons (MIT); emoji flags don't show on Windows.
const urls = import.meta.glob(
  "/node_modules/flag-icons/flags/4x3/{af,ar,bj,br,cn,co,cy,eg,et,fr,gr,hk,il,in,iq,ir,it,jp,ke,kp,kr,ma,mx,ng,nz,pf,ph,sa,sg,tg,tj,to,tr,tw,us,ws,za}.svg",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const countries: Record<string, string> = {
  african: "ng et eg za",
  yoruba: "ng bj tg",
  ethiopian: "et",
  latin_american: "mx br co ar",
  brazilian: "br",
  mexican: "mx",
  american: "us",
  arab: "sa eg ma iq",
  persian: "ir af tj",
  turkish: "tr",
  jewish: "il us",
  indian: "in",
  han_chinese: "cn tw hk sg",
  japanese: "jp",
  korean: "kr kp",
  filipino: "ph",
  french: "fr",
  italian: "it",
  greek: "gr cy",
  polynesian: "nz ws to pf",
};

const names = new Intl.DisplayNames(["en"], { type: "region" });

export const flagsFor = (id: string) =>
  (countries[id]?.split(" ") ?? []).map((code) => ({
    name: names.of(code.toUpperCase())!,
    src: urls[`/node_modules/flag-icons/flags/4x3/${code}.svg`]!,
  }));
