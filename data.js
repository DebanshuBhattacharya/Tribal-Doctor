/* ============================================================
   TRIBAL DOCTOR — PRODUCT DATA
   Single source of truth for all shop pages.

   The first 9 products are the original, fully written entries.
   Products marked  placeholder: true  were added from plants.json:
   their price, origin and image are PLACEHOLDERS — replace them with
   real values (and delete the placeholder flag) as each product is
   sourced and photographed.
   ============================================================ */

const PRODUCTS = [
  {
    id: "ashwagandha",
    name: "Ashwagandha Root",
    scientificName: "Withania somnifera",
    price: 399,
    category: "Roots",
    plantPart: "Root",
    origin: "Palamu, Jharkhand",
    image: "images/Ashwagandha.jpeg",
    description:
      "Sun-dried Ashwagandha root, hand-sorted and sourced directly from forest-adjacent communities in Jharkhand. Valued in traditional practice for centuries as a grounding, restorative root.",
    traditionalUse:
      "Traditionally used in Ayurvedic households as a restorative tonic, taken with warm milk to support strength, calm and everyday resilience.",
  },
  {
    id: "giloy",
    name: "Giloy",
    scientificName: "Tinospora cordifolia",
    price: 299,
    category: "Stems",
    plantPart: "Stem",
    origin: "Ranchi, Jharkhand",
    image: "images/Giloy.jpeg",
    description:
      "Dried Giloy stem cuttings, harvested seasonally and prepared using traditional drying methods passed down through generations of local herbalists.",
    traditionalUse:
      "Traditionally boiled into a bitter decoction (kadha) and taken during seasonal change to support the body's natural resilience.",
  },
  {
    id: "shatavari",
    name: "Shatavari Root",
    scientificName: "Asparagus racemosus",
    price: 449,
    category: "Roots",
    plantPart: "Root",
    origin: "Dumka, Jharkhand",
    image: "images/Shatavari.jpeg",
    description:
      "Whole, sun-dried Shatavari root bundles sourced from community foragers who follow seasonal, sustainable collection cycles.",
    traditionalUse:
      "Traditionally regarded as a nourishing root, taken as a powder mixed with milk or ghee as part of everyday wellness routines.",
  },
  {
    id: "mahua",
    name: "Mahua Flower",
    scientificName: "Madhuca longifolia",
    price: 249,
    category: "Flowers",
    plantPart: "Flower",
    origin: "Gumla, Jharkhand",
    image: "images/Mahua flower.jpeg",
    description:
      "Dried Mahua flowers, forest-collected during the short seasonal bloom and sun-dried using traditional community methods.",
    traditionalUse:
      "Traditionally used in local recipes and remedies passed down within the community, valued as a forest-sourced seasonal ingredient.",
  },
  {
    id: "neem",
    name: "Neem Leaves",
    scientificName: "Azadirachta indica",
    price: 179,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "Simdega, Jharkhand",
    image: "images/Neem.jpeg",
    description:
      "Shade-dried Neem leaves, hand-picked and cleaned before packing, retaining their characteristic bitter, purifying quality.",
    traditionalUse:
      "Traditionally steeped as a wash or infusion and used within households for everyday cleanliness practices.",
  },
  {
    id: "tulsi",
    name: "Tulsi",
    scientificName: "Ocimum tenuiflorum",
    price: 199,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "Ranchi, Jharkhand",
    image: "images/Tulsi.jpeg",
    description:
      "Hand-harvested Tulsi leaves, dried slowly in shade to preserve their aroma, sourced from small community-tended plots.",
    traditionalUse:
      "Traditionally brewed as a daily tea, valued in households as part of morning wellness rituals for generations.",
  },
  {
    id: "amla",
    name: "Amla",
    scientificName: "Phyllanthus emblica",
    price: 229,
    category: "Fruits",
    plantPart: "Fruit",
    origin: "Palamu, Jharkhand",
    image: "images/Amla.jpeg",
    description:
      "Sun-dried Amla fruit slices, collected during the winter harvest and prepared using traditional slow-drying methods.",
    traditionalUse:
      "Traditionally eaten dried, powdered, or soaked overnight, long valued in households as part of daily wellness routines.",
  },
  {
    id: "haritaki",
    name: "Haritaki",
    scientificName: "Terminalia chebula",
    price: 259,
    category: "Fruits",
    plantPart: "Fruit",
    origin: "Dumka, Jharkhand",
    image: "images/Haritaki.jpeg",
    description:
      "Whole dried Haritaki fruit, sourced from forest trees and sun-dried by community collectors using generations-old methods.",
    traditionalUse:
      "Traditionally taken as a fine powder, often mixed with warm water, and passed down as a household staple across generations.",
  },

  {
    id: "white-musli",
    name: "White Musli",
    scientificName: "Chlorophytum borivilianum",
    price: 499,
    category: "Roots",
    plantPart: "Root",
    origin: "Jharkhand, India",
    image: "images/White Musli.jpeg",
    description:
      "Carefully dried White Musli roots, traditionally valued in Indian herbal practices and sourced from cultivation and forest-adjacent regions.",
    traditionalUse:
      "Traditionally used in Ayurveda and regional herbal practices as a nourishing botanical, often associated with vitality, strength and general wellbeing.",
  },

  /* ---------- added from plants.json (placeholder price / origin / image) ---------- */
  {
    id: "brahmi",
    name: "Brahmi",
    scientificName: "Bacopa monnieri",
    hindiName: "ब्राह्मी",
    price: 179,
    category: "Whole Herbs",
    plantPart: "Whole herb",
    origin: "India",
    image: "images/Ashwagandha.jpeg",
    description:
      "Soft, creeping Brahmi herb dried whole, with its small succulent leaves and tender stems kept intact. Mild, earthy and faintly bitter, it is a familiar herb in Ayurvedic kitchens and household teas.",
    traditionalUse:
      "Traditionally taken as a tea or powder in Ayurvedic households, long associated with focus and memory.",
    placeholder: true,
  },
  {
    id: "gotu-kola",
    name: "Gotu Kola",
    scientificName: "Centella asiatica",
    hindiName: "मंडूकपर्णी",
    price: 179,
    category: "Whole Herbs",
    plantPart: "Whole herb",
    origin: "India",
    image: "images/Ashwagandha.jpeg",
    description:
      "Delicate, fan-shaped Gotu Kola leaves dried together with their slender trailing stems. A low-growing herb of damp ground across India, with a gentle, grassy flavour.",
    traditionalUse:
      "Traditionally used fresh or dried in teas and household preparations for everyday wellbeing.",
    placeholder: true,
  },
  {
    id: "kalmegh",
    name: "Kalmegh",
    scientificName: "Andrographis paniculata",
    hindiName: "कालमेघ",
    price: 179,
    category: "Whole Herbs",
    plantPart: "Whole herb",
    origin: "India",
    image: "images/Ashwagandha.jpeg",
    description:
      "Slim, branching Kalmegh stems and narrow leaves, dried whole. Known as the king of bitters, it has a sharp, lingering bitterness, so a little goes a long way.",
    traditionalUse:
      "Traditionally prepared as a bitter infusion and taken during seasonal change.",
    placeholder: true,
  },
  {
    id: "bhumi-amla",
    name: "Bhumi Amla",
    scientificName: "Phyllanthus niruri",
    hindiName: "भुई आंवला",
    price: 179,
    category: "Whole Herbs",
    plantPart: "Whole herb",
    origin: "India",
    image: "images/Ashwagandha.jpeg",
    description:
      "Tiny-leafed Bhumi Amla, a low monsoon herb dried whole with its fine leaves and small seed pods along the stem. The name means ground amla, after the small round fruits that hang beneath the leaves.",
    traditionalUse:
      "Traditionally used as a dried herb in decoctions within Ayurvedic households.",
    placeholder: true,
  },
  {
    id: "shankhpushpi",
    name: "Shankhpushpi",
    scientificName: "Convolvulus pluricaulis",
    hindiName: "शंखपुष्पी",
    price: 179,
    category: "Whole Herbs",
    plantPart: "Whole herb",
    origin: "India",
    image: "images/Ashwagandha.jpeg",
    description:
      "Fine, wiry Shankhpushpi stems and small leaves, dried whole. Named for its conch-shaped flowers, it is a small creeping plant with a light, mildly bitter taste.",
    traditionalUse:
      "Traditionally taken as a tea or syrup in Ayurvedic practice, associated with calm and focus.",
    placeholder: true,
  },
  {
    id: "chirayata",
    name: "Chirayata",
    scientificName: "Swertia chirata",
    hindiName: "चिरायता",
    price: 179,
    category: "Whole Herbs",
    plantPart: "Whole herb",
    origin: "India",
    image: "images/Ashwagandha.jpeg",
    description:
      "Slender, branching Chirayata stems and leaves, dried whole from a herb of the cool hill regions. Pale brown and brittle, with a famously strong bitter taste.",
    traditionalUse:
      "Traditionally brewed as a strongly bitter infusion, used in household seasonal routines.",
    placeholder: true,
  },
  {
    id: "apamarga",
    name: "Apamarga",
    scientificName: "Achyranthes aspera",
    hindiName: "अपामार्ग",
    price: 179,
    category: "Whole Herbs",
    plantPart: "Whole herb",
    origin: "India",
    image: "images/Ashwagandha.jpeg",
    description:
      "Dried Apamarga with its long, slender flower spikes and rough, oval leaves. A hardy roadside herb found across India, long known in village herbal practice.",
    traditionalUse:
      "Traditionally used in Ayurvedic and regional herbal practice as a dried herb.",
    placeholder: true,
  },
  {
    id: "punarnava",
    name: "Punarnava",
    scientificName: "Boerhavia diffusa",
    hindiName: "पुनर्नवा",
    price: 299,
    category: "Roots",
    plantPart: "Root",
    origin: "India",
    image: "images/Ashwagandha.jpeg",
    description:
      "Tan, wiry Punarnava root pieces with a firm, woody centre. The name means that which renews itself, for the way the plant springs back with every monsoon.",
    traditionalUse:
      "Traditionally used in Ayurvedic households as a decoction or powder.",
    placeholder: true,
  },
  {
    id: "mulethi",
    name: "Mulethi",
    scientificName: "Glycyrrhiza glabra",
    hindiName: "मुलेठी",
    price: 299,
    category: "Roots",
    plantPart: "Root",
    origin: "India",
    image: "images/Ashwagandha.jpeg",
    description:
      "Pale yellow, fibrous liquorice root sticks with a naturally sweet, woody flavour. Cleaned, dried and cut into pieces for chewing, brewing or grinding.",
    traditionalUse:
      "Traditionally chewed or brewed as a sweet tea, commonly kept at home for throat comfort.",
    placeholder: true,
  },
  {
    id: "manjistha",
    name: "Manjistha",
    scientificName: "Rubia cordifolia",
    hindiName: "मजीठ",
    price: 299,
    category: "Roots",
    plantPart: "Root",
    origin: "India",
    image: "images/Ashwagandha.jpeg",
    description:
      "Thin, reddish-brown Manjistha roots, dried and cut into lengths. The root's deep red-orange colour has made it valued as a natural dye as well as a herb.",
    traditionalUse:
      "Traditionally used in Ayurvedic preparations and valued as a natural red-orange dye.",
    placeholder: true,
  },
  {
    id: "anantmool",
    name: "Anantmool",
    scientificName: "Hemidesmus indicus",
    hindiName: "अनंतमूल",
    price: 299,
    category: "Roots",
    plantPart: "Root",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Slim, aromatic Anantmool roots, also called Indian sarsaparilla, dried and cut. Dark brown outside, with a sweet, vanilla-like scent and a woody taste.",
    traditionalUse:
      "Traditionally used in cooling drinks and decoctions in Indian households.",
    placeholder: true,
  },
  {
    id: "nagarmotha",
    name: "Nagarmotha",
    scientificName: "Cyperus rotundus",
    hindiName: "नागरमोथा",
    price: 299,
    category: "Roots",
    plantPart: "Tuber",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Dark, spindle-shaped Nagarmotha tubers from a hardy sedge grass, dried and cut. Deeply fragrant, with a woody, earthy scent that fills the room when opened.",
    traditionalUse:
      "Traditionally used in Ayurvedic decoctions and as a fragrant herb.",
    placeholder: true,
  },
  {
    id: "bala",
    name: "Bala",
    scientificName: "Sida cordifolia",
    hindiName: "बला",
    price: 299,
    category: "Roots",
    plantPart: "Root",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Slender, fibrous Bala root pieces, pale tan in colour and dried whole. Taken from the country mallow plant, a small shrub found along field edges and wasteland.",
    traditionalUse:
      "Traditionally used in Ayurvedic oils and powders as a nourishing root.",
    placeholder: true,
  },
  {
    id: "vidari-kand",
    name: "Vidari Kand",
    scientificName: "Pueraria tuberosa",
    hindiName: "विदारीकंद",
    price: 299,
    category: "Roots",
    plantPart: "Tuber",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Large, starchy Vidari Kand tubers from a climbing vine, sliced and dried into pale, chalky pieces. They grind into a fine, light powder.",
    traditionalUse:
      "Traditionally taken as a powder in Ayurvedic routines, often with milk.",
    placeholder: true,
  },
  {
    id: "kali-musli",
    name: "Kali Musli",
    scientificName: "Curculigo orchioides",
    hindiName: "काली मुसली",
    price: 299,
    category: "Roots",
    plantPart: "Root",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, tapering Kali Musli roots with a dark brown-black skin, dried whole. The name means black musli, after its colour, to tell it apart from the paler white musli.",
    traditionalUse:
      "Traditionally used in Ayurvedic and regional herbal practice as a restorative root.",
    placeholder: true,
  },
  {
    id: "turmeric",
    name: "Turmeric",
    scientificName: "Curcuma longa",
    hindiName: "हल्दी",
    price: 199,
    category: "Rhizomes",
    plantPart: "Rhizome",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Whole dried Turmeric fingers with a bright golden-orange interior and a warm, earthy aroma. Hard and dense, ready to grind into powder at home.",
    traditionalUse:
      "Traditionally used in everyday cooking and household remedies, often taken with warm milk.",
    placeholder: true,
  },
  {
    id: "ginger",
    name: "Ginger",
    scientificName: "Zingiber officinale",
    hindiName: "अदरक",
    price: 199,
    category: "Rhizomes",
    plantPart: "Rhizome",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Sun-dried Ginger rhizome pieces, buff-tan and fibrous, known as sonth. Sharper and more concentrated than fresh ginger, with a pungent, warming aroma.",
    traditionalUse:
      "Traditionally brewed as a warming tea and used in everyday cooking and home remedies.",
    placeholder: true,
  },
  {
    id: "black-turmeric",
    name: "Black Turmeric",
    scientificName: "Curcuma caesia",
    hindiName: "काली हल्दी",
    price: 199,
    category: "Rhizomes",
    plantPart: "Rhizome",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Rare Black Turmeric rhizomes with a striking blue-black centre and a camphor-like scent, dried in slices. A lesser-known cousin of the common yellow turmeric.",
    traditionalUse:
      "Traditionally used in regional herbal practice and folk remedies.",
    placeholder: true,
  },
  {
    id: "zedoary",
    name: "Zedoary",
    scientificName: "Curcuma zedoaria",
    hindiName: "कचूर",
    price: 199,
    category: "Rhizomes",
    plantPart: "Rhizome",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Pale, buff-coloured Zedoary rhizome slices from a relative of turmeric and ginger. Dried to a firm texture, with a fragrant, earthy aroma and a slightly bitter edge.",
    traditionalUse:
      "Traditionally used as a fragrant rhizome in Ayurvedic preparations and cooking.",
    placeholder: true,
  },
  {
    id: "greater-galangal",
    name: "Greater Galangal",
    scientificName: "Alpinia galanga",
    hindiName: "कुलंजन",
    price: 199,
    category: "Rhizomes",
    plantPart: "Rhizome",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Reddish-brown Greater Galangal rhizome, cut into small dried pieces. Sharp and peppery, with a ginger-like aroma and a hint of citrus.",
    traditionalUse:
      "Traditionally used as a warming spice and in herbal decoctions.",
    placeholder: true,
  },
  {
    id: "aromatic-ginger",
    name: "Aromatic Ginger",
    scientificName: "Kaempferia galanga",
    hindiName: "चंद्रशूर",
    price: 199,
    category: "Rhizomes",
    plantPart: "Rhizome",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, pale Aromatic Ginger rhizome slices, dried until firm. A close relative of ginger with a sweet, camphor-like fragrance rather than ginger's heat.",
    traditionalUse:
      "Traditionally used as a fragrant rhizome in household and herbal preparations.",
    placeholder: true,
  },
  {
    id: "vacha",
    name: "Vacha",
    scientificName: "Acorus calamus",
    hindiName: "वच",
    price: 199,
    category: "Rhizomes",
    plantPart: "Rhizome",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Knobbly, brown Vacha rhizome, also known as sweet flag, dried and cut into pieces. Strongly aromatic and bitter-pungent, with a distinctive woody scent.",
    traditionalUse:
      "Traditionally used in small amounts within Ayurvedic preparations.",
    placeholder: true,
  },
  {
    id: "long-pepper",
    name: "Long Pepper",
    scientificName: "Piper longum",
    hindiName: "पिप्पली",
    price: 199,
    category: "Fruits",
    plantPart: "Fruit",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Short, rough Long Pepper catkins, dried whole, grey-brown and finely ridged. Hotter and more complex than black pepper, with a sweet, lingering heat.",
    traditionalUse:
      "Traditionally used as a warming spice and in Ayurvedic powders and decoctions.",
    placeholder: true,
  },
  {
    id: "black-pepper",
    name: "Black Pepper",
    scientificName: "Piper nigrum",
    hindiName: "काली मिर्च",
    price: 199,
    category: "Fruits",
    plantPart: "Fruit",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Whole dried Black Pepper berries, dark, wrinkled and richly pungent. The everyday kitchen spice, sold whole to be freshly cracked or ground.",
    traditionalUse:
      "Traditionally used as a spice and in household herbal blends such as kadha.",
    placeholder: true,
  },
  {
    id: "bahera",
    name: "Bahera",
    scientificName: "Terminalia bellirica",
    hindiName: "बहेड़ा",
    price: 199,
    category: "Fruits",
    plantPart: "Fruit",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Round, ridged Bahera fruit with a tan-brown, slightly velvety skin, dried whole. One of the three fruits of the classic Triphala blend, with a dry, astringent taste.",
    traditionalUse:
      "Traditionally taken as a powder; one of the three fruits of the classic Triphala blend.",
    placeholder: true,
  },
  {
    id: "gokhru",
    name: "Gokhru",
    scientificName: "Tribulus terrestris",
    hindiName: "गोखरू",
    price: 199,
    category: "Fruits",
    plantPart: "Fruit",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, hard, star-shaped Gokhru fruits, dried whole, each with sharp thorny spines. They grow on a creeping plant that spreads across dry, sandy ground.",
    traditionalUse:
      "Traditionally taken as a powder or decoction in Ayurvedic practice.",
    placeholder: true,
  },
  {
    id: "bael",
    name: "Bael",
    scientificName: "Aegle marmelos",
    hindiName: "बेल",
    price: 199,
    category: "Fruits",
    plantPart: "Fruit",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Dried slices of Bael fruit, golden-brown and brittle, cut from the hard-shelled fruit of the sacred bael tree. Sweet-smelling, with a tangy, resinous flavour.",
    traditionalUse:
      "Traditionally dried and taken as a powder, or enjoyed fresh as a cooling summer drink.",
    placeholder: true,
  },
  {
    id: "vidanga",
    name: "Vidanga",
    scientificName: "Embelia ribes",
    hindiName: "विडंग",
    price: 199,
    category: "Fruits",
    plantPart: "Fruit",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, round, reddish-brown Vidanga berries, dried whole and finely wrinkled. Peppery and slightly astringent, from a climbing shrub of the forest edge.",
    traditionalUse:
      "Traditionally used in Ayurvedic preparations as a dried berry.",
    placeholder: true,
  },
  {
    id: "reetha",
    name: "Reetha",
    scientificName: "Sapindus mukorossi",
    hindiName: "रीठा",
    price: 199,
    category: "Fruits",
    plantPart: "Fruit",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Round, wrinkled Reetha soapnuts, amber to dark brown and dried whole. Their natural saponins lather gently in water, which is why they have long been used as a cleanser.",
    traditionalUse:
      "Traditionally used as a natural cleanser for hair and cloth.",
    placeholder: true,
  },
  {
    id: "shikakai",
    name: "Shikakai",
    scientificName: "Acacia concinna",
    hindiName: "शिकाकाई",
    price: 199,
    category: "Fruits",
    plantPart: "Pod",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Long, thin, curved Shikakai pods, dark brown and dried whole. The name means fruit for hair, and the pods produce a mild, soft lather when soaked.",
    traditionalUse:
      "Traditionally used as a gentle hair wash, often combined with reetha and amla.",
    placeholder: true,
  },
  {
    id: "amaltas",
    name: "Amaltas",
    scientificName: "Cassia fistula",
    hindiName: "अमलतास",
    price: 199,
    category: "Fruits",
    plantPart: "Pod",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Long, cylindrical Amaltas pods, dark brown and sometimes half a metre in length. Taken from the golden shower tree, with a sticky, sweet-smelling pulp inside.",
    traditionalUse:
      "Traditionally used in Ayurvedic preparations from the long dried pods.",
    placeholder: true,
  },
  {
    id: "cardamom",
    name: "Cardamom",
    scientificName: "Elettaria cardamomum",
    hindiName: "इलायची",
    price: 149,
    category: "Seeds",
    plantPart: "Pod",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Plump green Cardamom pods, dried whole to hold their sweet, floral, camphor-bright aroma. Crack a pod open and the tiny black seeds inside release the fragrance.",
    traditionalUse:
      "Traditionally used in teas, sweets and household preparations enjoyed after meals.",
    placeholder: true,
  },
  {
    id: "kalonji",
    name: "Kalonji",
    scientificName: "Nigella sativa",
    hindiName: "कलौंजी",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, matte-black, angular Kalonji seeds with a sharp peppery taste and a faint oregano-like aroma. Often scattered over breads and into pickles.",
    traditionalUse:
      "Traditionally used in cooking and pickles, and in household remedies across India.",
    placeholder: true,
  },
  {
    id: "fenugreek",
    name: "Fenugreek",
    scientificName: "Trigonella foenum-graecum",
    hindiName: "मेथी",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, golden-yellow, squarish Fenugreek seeds, hard and dense. Bittersweet, with a warm, maple-like aroma that deepens when lightly roasted.",
    traditionalUse:
      "Traditionally soaked overnight or used in cooking and everyday home remedies.",
    placeholder: true,
  },
  {
    id: "fennel",
    name: "Fennel",
    scientificName: "Foeniculum vulgare",
    hindiName: "सौंफ",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Pale green, ridged Fennel seeds, slender and curved. Sweet and aromatic, with a mild liquorice flavour that makes them a classic after-meal seed.",
    traditionalUse:
      "Traditionally chewed after meals and brewed as a gentle tea.",
    placeholder: true,
  },
  {
    id: "cumin",
    name: "Cumin",
    scientificName: "Cuminum cyminum",
    hindiName: "जीरा",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Slim, ridged, brown-grey Cumin seeds, dried whole for a warm, earthy, slightly citrusy aroma. A kitchen staple, best toasted briefly before use.",
    traditionalUse:
      "Traditionally used in cooking and as a warm infusion after meals.",
    placeholder: true,
  },
  {
    id: "coriander-seed",
    name: "Coriander Seed",
    scientificName: "Coriandrum sativum",
    hindiName: "धनिया",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Round, tan Coriander seeds, dried whole with a gently ridged shell. Mild and citrusy-sweet, with a warm, nutty aroma that grows when lightly toasted.",
    traditionalUse:
      "Traditionally used in cooking and as a cooling infusion in Indian households.",
    placeholder: true,
  },
  {
    id: "kapikachhu",
    name: "Kapikachhu",
    scientificName: "Mucuna pruriens",
    hindiName: "कपिकच्छु",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Smooth, glossy, flat Kapikachhu seeds, kidney-shaped and hard. Taken from the pods of a climbing legume that grows wild in forests and field edges.",
    traditionalUse:
      "Traditionally taken as a seed powder in Ayurvedic practice.",
    placeholder: true,
  },
  {
    id: "malkangni",
    name: "Malkangni",
    scientificName: "Celastrus paniculatus",
    hindiName: "मालकांगनी",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, oval Malkangni seeds with a reddish-brown shell, rich in natural oil. Strongly aromatic, from a woody climber of the forest.",
    traditionalUse:
      "Traditionally used in Ayurvedic preparations and herbal oils.",
    placeholder: true,
  },
  {
    id: "jamun-seed",
    name: "Jamun Seed",
    scientificName: "Syzygium cumini",
    hindiName: "जामुन",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Hard, oval Jamun seeds, pale grey-brown, taken from the stones of the deep purple jamun fruit and dried whole. They grind to a fine, light powder.",
    traditionalUse:
      "Traditionally dried and powdered, a long-standing household ingredient.",
    placeholder: true,
  },
  {
    id: "chakramard",
    name: "Chakramard",
    scientificName: "Cassia tora",
    hindiName: "चक्रमर्द",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, glossy, brownish-green Chakramard seeds, hard and angular, dried whole. From a common wayside plant whose leaves are also eaten as a green in many regions.",
    traditionalUse:
      "Traditionally used as a seed and leaf herb in regional household practice.",
    placeholder: true,
  },
  {
    id: "chironji",
    name: "Chironji",
    scientificName: "Buchanania lanzan",
    hindiName: "चिरौंजी",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, lens-shaped Chironji kernels, tan to light brown, from a forest tree. Sweet and nutty, with a flavour close to almond, and a favourite in Indian sweets.",
    traditionalUse:
      "Traditionally used in sweets and desserts and valued as a forest-collected nut.",
    placeholder: true,
  },
  {
    id: "flaxseed",
    name: "Flaxseed",
    scientificName: "Linum usitatissimum",
    hindiName: "अलसी",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Smooth, glossy, flat brown Flaxseed, dried whole. Nutty and mild, and easy to roast lightly or grind fresh for a fuller flavour.",
    traditionalUse:
      "Traditionally roasted and eaten, and used in everyday home cooking.",
    placeholder: true,
  },
  {
    id: "sesame",
    name: "Sesame",
    scientificName: "Sesamum indicum",
    hindiName: "तिल",
    price: 149,
    category: "Seeds",
    plantPart: "Seed",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Tiny, flat, teardrop-shaped Sesame seeds with a rich, nutty flavour. Dried and cleaned, ready for roasting, sweets and everyday cooking.",
    traditionalUse:
      "Traditionally used in cooking, sweets and oil massage across India.",
    placeholder: true,
  },
  {
    id: "arjuna",
    name: "Arjuna",
    scientificName: "Terminalia arjuna",
    hindiName: "अर्जुन",
    price: 199,
    category: "Barks",
    plantPart: "Bark",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Thick, curved Arjuna bark pieces, smooth and pale grey on the outside and pinkish-red within. Cut from a tall riverside tree and dried until firm and brittle.",
    traditionalUse:
      "Traditionally taken as a bark decoction in Ayurvedic households.",
    placeholder: true,
  },
  {
    id: "cinnamon",
    name: "Cinnamon",
    scientificName: "Cinnamomum verum",
    hindiName: "दालचीनी",
    price: 199,
    category: "Barks",
    plantPart: "Bark",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Thin, papery Cinnamon quills, rolled tightly in layers and pale tan in colour. Delicate and sweet-smelling, softer in flavour than common cassia.",
    traditionalUse: "Traditionally used as a warming spice and in herbal teas.",
    placeholder: true,
  },
  {
    id: "kutaj",
    name: "Kutaj",
    scientificName: "Holarrhena pubescens",
    hindiName: "कुटज",
    price: 199,
    category: "Barks",
    plantPart: "Bark",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Rough, grey-brown Kutaj bark pieces, dried and cut from a small deciduous tree. Hard and fibrous, with a distinctly bitter taste.",
    traditionalUse: "Traditionally used in Ayurvedic decoctions and powders.",
    placeholder: true,
  },
  {
    id: "kachnar",
    name: "Kachnar",
    scientificName: "Bauhinia variegata",
    hindiName: "कचनार",
    price: 199,
    category: "Barks",
    plantPart: "Bark",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Thick, rough Kachnar bark pieces, greyish-brown and dried until firm. Taken from the mountain ebony tree, which is also loved for its orchid-like pink flowers.",
    traditionalUse:
      "Traditionally used as a bark decoction in Ayurvedic practice.",
    placeholder: true,
  },
  {
    id: "hadjod",
    name: "Hadjod",
    scientificName: "Cissus quadrangularis",
    hindiName: "हड़जोड़",
    price: 229,
    category: "Stems",
    plantPart: "Stem",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "The distinctive four-angled, jointed stems of the Hadjod vine, cut into segments and dried. Green-tinged and brittle, with a name meaning bone-joining.",
    traditionalUse:
      "Traditionally used in Ayurvedic preparations; its Hindi name refers to bone-joining.",
    placeholder: true,
  },
  {
    id: "tej-patta",
    name: "Tej Patta",
    scientificName: "Cinnamomum tamala",
    hindiName: "तेजपत्ता",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Long, leathery Tej Patta leaves, also known as Indian bay leaf, each marked by three prominent veins. Dried to a warm olive-brown, with a cinnamon-and-clove fragrance.",
    traditionalUse:
      "Traditionally used as an aromatic cooking leaf and in herbal blends.",
    placeholder: true,
  },
  {
    id: "moringa",
    name: "Moringa",
    scientificName: "Moringa oleifera",
    hindiName: "सहजन",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, oval Moringa leaflets from the drumstick tree, shade-dried to keep their deep green colour. Earthy and lightly peppery, easy to crush into powder.",
    traditionalUse:
      "Traditionally eaten as a leafy green and dried into powder.",
    placeholder: true,
  },
  {
    id: "bhringraj",
    name: "Bhringraj",
    scientificName: "Eclipta prostrata",
    hindiName: "भृंगराज",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Narrow, lance-shaped Bhringraj leaves from the false daisy plant, dried to a dark green. The plant's name translates to king of the hair.",
    traditionalUse: "Traditionally used in hair oils and herbal pastes.",
    placeholder: true,
  },
  {
    id: "gudmar",
    name: "Gudmar",
    scientificName: "Gymnema sylvestre",
    hindiName: "गुड़मार",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, oval, slightly pointed Gudmar leaves, dried and green-brown in colour. The name means sugar destroyer, a nod to the way the leaf is said to dull the taste of sweetness.",
    traditionalUse:
      "Traditionally brewed as a leaf tea in Ayurvedic households.",
    placeholder: true,
  },
  {
    id: "harsingar",
    name: "Harsingar",
    scientificName: "Nyctanthes arbor-tristis",
    hindiName: "हरसिंगार",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Rough, sandpapery Harsingar leaves, dried to a dark green-grey. They come from the night jasmine, a tree whose fragrant flowers bloom at night and fall by dawn.",
    traditionalUse:
      "Traditionally brewed as a leaf decoction in household practice.",
    placeholder: true,
  },
  {
    id: "henna",
    name: "Henna",
    scientificName: "Lawsonia inermis",
    hindiName: "मेहंदी",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, narrow Henna leaves, dried and ready to grind into powder. Earthy and green-brown in colour, and best known for the rich reddish stain they leave behind.",
    traditionalUse:
      "Traditionally ground into a paste for hair care and hand decoration.",
    placeholder: true,
  },
  {
    id: "nirgundi",
    name: "Nirgundi",
    scientificName: "Vitex negundo",
    hindiName: "निर्गुंडी",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Grey-green Nirgundi leaves, each split into narrow leaflets like fingers on a hand. Dried to keep their strong, sharp, aromatic scent.",
    traditionalUse:
      "Traditionally used as a leaf decoction and in herbal steam and oils.",
    placeholder: true,
  },
  {
    id: "pudina",
    name: "Pudina",
    scientificName: "Mentha arvensis",
    hindiName: "पुदीना",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Dried Pudina, or field mint, with small serrated leaves in a bright green. Cool and fresh in aroma, with a clean menthol character.",
    traditionalUse:
      "Traditionally brewed as a refreshing tea and used in cooking.",
    placeholder: true,
  },
  {
    id: "lemongrass",
    name: "Lemongrass",
    scientificName: "Cymbopogon citratus",
    hindiName: "नींबू घास",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Long, slender Lemongrass blades, cut into short lengths and dried. Bright and citrusy, with a clean lemon fragrance that releases in hot water.",
    traditionalUse: "Traditionally brewed as a fragrant tea.",
    placeholder: true,
  },
  {
    id: "curry-leaf",
    name: "Curry Leaf",
    scientificName: "Murraya koenigii",
    hindiName: "करी पत्ता",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Small, glossy Curry Leaf leaflets, dried gently so they keep their aroma. Savoury, slightly citrusy and nutty, used to temper dishes across India.",
    traditionalUse:
      "Traditionally used in everyday cooking and as a dried herb.",
    placeholder: true,
  },
  {
    id: "aloe-vera",
    name: "Aloe Vera",
    scientificName: "Aloe vera",
    hindiName: "घृतकुमारी",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Thick, fleshy Aloe Vera leaf, cut and dried into pale, brittle pieces. Taken from the succulent plant grown in homes and gardens across India.",
    traditionalUse:
      "Traditionally used in household skin and wellness routines.",
    placeholder: true,
  },
  {
    id: "vasaka",
    name: "Vasaka",
    scientificName: "Adhatoda zeylanica",
    hindiName: "अडूसा",
    price: 149,
    category: "Leaves",
    plantPart: "Leaf",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Large, lance-shaped Vasaka leaves, dark green and dried flat. A shrub of dry wasteland and hedgerows, with a strong, bitter smell when crushed.",
    traditionalUse:
      "Traditionally brewed as a leaf decoction in Ayurvedic households.",
    placeholder: true,
  },
  {
    id: "aparajita",
    name: "Aparajita",
    scientificName: "Clitoria ternatea",
    hindiName: "अपराजिता",
    price: 249,
    category: "Flowers",
    plantPart: "Flower",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Deep indigo-blue Aparajita flowers, also called butterfly pea, dried whole. They colour water a vivid blue, which shifts to violet with a squeeze of lemon.",
    traditionalUse: "Traditionally brewed as a vivid blue flower tea.",
    placeholder: true,
  },
  {
    id: "hibiscus",
    name: "Hibiscus",
    scientificName: "Hibiscus rosa-sinensis",
    hindiName: "गुड़हल",
    price: 249,
    category: "Flowers",
    plantPart: "Flower",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Rich red, papery Hibiscus petals, dried carefully to keep their colour. Soft and mildly tangy, and a familiar sight in Indian gardens and temples.",
    traditionalUse:
      "Traditionally steeped as a tea and used in hair care preparations.",
    placeholder: true,
  },
  {
    id: "palash",
    name: "Palash",
    scientificName: "Butea monosperma",
    hindiName: "पलाश",
    price: 249,
    category: "Flowers",
    plantPart: "Flower",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Brilliant orange-red Palash flowers from the flame of the forest tree, which blooms on bare branches in spring. Dried to a deep rust-orange colour.",
    traditionalUse:
      "Traditionally steeped to make a natural orange-yellow dye, especially around Holi.",
    placeholder: true,
  },
  {
    id: "nagkesar",
    name: "Nagkesar",
    scientificName: "Mesua ferrea",
    hindiName: "नागकेसर",
    price: 249,
    category: "Flowers",
    plantPart: "Flower",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Delicate golden-brown Nagkesar stamens and buds from the Ceylon ironwood tree. Light and silky, with a sweet, heady fragrance.",
    traditionalUse:
      "Traditionally used in Ayurvedic preparations as a fragrant dried flower.",
    placeholder: true,
  },
  {
    id: "sacred-lotus",
    name: "Sacred Lotus",
    scientificName: "Nelumbo nucifera",
    hindiName: "कमल",
    price: 249,
    category: "Flowers",
    plantPart: "Flower",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Soft, pale pink to cream Sacred Lotus petals, dried gently so they stay whole. Light and papery, with a faint, sweet floral scent.",
    traditionalUse:
      "Traditionally steeped as a tea and used in Ayurvedic preparations.",
    placeholder: true,
  },
  {
    id: "damask-rose",
    name: "Damask Rose",
    scientificName: "Rosa damascena",
    hindiName: "गुलाब",
    price: 249,
    category: "Flowers",
    plantPart: "Petal",
    origin: "India",
    image: "images/placeholder.svg",
    description:
      "Soft pink Damask Rose petals, dried gently to hold their colour and sweet, rich fragrance. Whole petals, not crushed.",
    traditionalUse:
      "Traditionally steeped in teas and used to make gulkand and rose water.",
    placeholder: true,
  },
];

/* ---------- helpers shared across pages ---------- */

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

function formatPrice(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

/* ---------- shared cart storage (used on every page) ---------- */

const CART_KEY = "tribalDoctorCart";
const DELIVERY_CHARGE = 50;
const FREE_DELIVERY_THRESHOLD = 999;

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id, quantity) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id, quantity });
  }
  saveCart(cart);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function getCartSubtotal() {
  return getCart().reduce((sum, item) => {
    const product = getProductById(item.id);
    return product ? sum + product.price * item.quantity : sum;
  }, 0);
}

function getDeliveryCharge(subtotal) {
  if (subtotal === 0) return 0;
  return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}

/* keeps the navbar cart badge in sync on every page */
function updateCartCount() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = getCartCount();
  });
}

document.addEventListener("DOMContentLoaded", updateCartCount);