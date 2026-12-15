/**
 * All photography is from Unsplash (free to use under the Unsplash License).
 * Images are referenced by their Unsplash photo id and sized on the fly by
 * Unsplash's image CDN, so every card only downloads the pixels it needs.
 *
 * To self-host the images instead, set VITE_IMAGE_BASE (e.g. "/images") and put
 * files named `<id>.jpg` in that folder.
 */
const LOCAL_BASE = import.meta.env.VITE_IMAGE_BASE as string | undefined

export const photo = (id: string, width = 900, height?: number) => {
  if (LOCAL_BASE) return `${LOCAL_BASE}/${id}.jpg`
  const h = height ? `&h=${height}` : ''
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}${h}&q=80`
}

/** Named photo ids, grouped so they're easy to swap for your own shoots. */
export const IMG = {
  // Editorial / campaign
  heroHands: '1756355201570-4437a6e34717',
  portraitBun: '1794265474123-00a156207e83',
  portraitNoir: '1794265473595-13dbd3ad48b0',
  portraitChains: '1598218940656-7126545fd283',
  portraitGold: '1788499584555-72f6fea7d78e',
  whiteShirt: '1585960622850-ed33c41d6418',
  trayOfGold: '1650455221359-3aebf920bcc5',
  coatStreet: '1618333453296-9e35280fd6b1',
  trenchCoat: '1648066380643-675d30c3cd17',
  // Jewelry
  hoopsOnStone: '1617038220319-276d3cfab638',
  dropEarrings: '1727990865600-91f8cb8b0168',
  pendantDark: '1569397288884-4d43d6738fbd',
  keyPendant: '1620656798579-1984d9e87df7',
  chainBracelet: '1602173574767-37ac01994b2a',
  ringBox: '1631982690223-8aa4be0a2497',
  ringsCloseup: '1633934542430-0905ccb5f050',
  pearlRing: '1617038260897-41a1f14a8ca0',
  filigreeEarrings: '1701777892740-88419a701472',
  blazerNecklace: '1616837874254-8d5aaa63e273',
  // Watches
  chronoLeather: '1524805444758-089113d48a6d',
  wristSuit: '1618215650148-e8e61eae521c',
  twoToneChrono: '1587925358603-c2eea5305bbc',
  bronzeDial: '1600003014608-c2ccc1570a65',
  roseDial: '1620625515032-6ed0c1790c75',
  // Bags
  ivoryTopHandle: '1682745230951-8a5aa9a474a0',
  metallicBag: '1589363358751-ab05797e5629',
  redSatchel: '1584917865442-de89df76afd3',
  greyCrossbody: '1575202332411-b01fe9ace7a8',
  noirDuffle: '1705909237050-7a7625b47fac',
  streetBag: '1566534335938-05f1f2949435',
  // Sunglasses
  rivieraShades: '1577803645773-f96470509666',
  noirShades: '1584036553516-bf83210aa16c',
  blushShades: '1508296695146-257a814070b4',
  tortoiseShades: '1559070081-648fb00b2ed1',
  shadesWithPurse: '1509695507497-903c140c43b0',
  aviatorShades: '1589642380614-4a8c2147b857',
  shadesShelf: '1611222777277-61319d63ca94',
  // Perfume
  amberBottles: '1622618991746-fe6004db3a47',
  silverCapBottle: '1761659760494-32b921a2449f',
  perfumeBar: '1615634260167-c8cdede054de',
  minimalBottle: '1760920250029-36af9369a0bb',
  // Lifestyle
  goldClip: '1744177762258-c98418b7a4eb',
  goldClaw: '1744177762256-e2594b4894b6',
  goldFlowers: '1758723208958-c18fa48aaff3',
  satinScrunchies: '1777795530508-005312461d00',
  silk: '1606259458027-54d2a728b6ab',
  hairVine: '1549236177-77e8271c34b6',
  scarfBust: '1777795530497-205664bbd965',
} as const
