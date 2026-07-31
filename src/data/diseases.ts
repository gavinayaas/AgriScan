import { DiseaseDatabaseItem } from '../types';

import tomatoEarlyBlightImg from '../assets/images/tomato_early_blight_1785344314324.jpg';
import tomatoLeafCurlImg from '../assets/images/tomato_leaf_curl_1785344329167.jpg';
import riceBlastImg from '../assets/images/rice_blast_1785344343070.jpg';
import bacterialLeafBlightImg from '../assets/images/bacterial_leaf_blight_1785344358715.jpg';
import potatoLateBlightImg from '../assets/images/potato_late_blight_1785344373514.jpg';
import wheatRustImg from '../assets/images/wheat_rust_1785344388822.jpg';
import maizeArmywormImg from '../assets/images/maize_armyworm_1785344403153.jpg';
import cottonBlightImg from '../assets/images/cotton_blight_1785344416849.jpg';

import appleScabImg from '../assets/images/apple_scab_1785345580252.jpg';
import bananaSigatokaImg from '../assets/images/banana_sigatoka_1785345528048.jpg';
import chilliLeafCurlImg from '../assets/images/chilli_leaf_curl_1785345545298.jpg';
import citrusCankerImg from '../assets/images/citrus_canker_1785345509893.jpg';
import mangoAnthracnoseImg from '../assets/images/mango_anthracnose_1785345492785.jpg';
import papayaRingspotImg from '../assets/images/papaya_ringspot_1785345471963.jpg';
import sugarcaneRedRotImg from '../assets/images/sugarcane_red_rot_1785345563248.jpg';

export const POPULAR_CROPS = [
  'Tomato',
  'Rice (Paddy)',
  'Potato',
  'Wheat',
  'Maize (Corn)',
  'Cotton',
  'Sugarcane',
  'Banana',
  'Chili / Pepper',
  'Citrus',
  'Mango',
  'Papaya',
  'Apple',
  'Coffee',
  'Grape',
  'Groundnut'
];

export const DISEASE_DATABASE: DiseaseDatabaseItem[] = [
  {
    id: 'dis-1',
    crop: 'Tomato',
    diseaseName: 'Tomato Early Blight',
    scientificName: 'Alternaria solani',
    category: 'Fungal',
    severity: 'High',
    symptoms: [
      'Dark brown to black target-like spots with concentric rings on leaves.',
      'Yellow halo surrounding the leaf lesions.',
      'Lower foliage dies off prematurely leaving fruits exposed to sunscald.'
    ],
    chemicalTreatments: [
      'Spray Chlorothalonil 75 WP or Mancozeb 75 WP (2g / L water).',
      'Apply Copper Oxychloride 50 WP during warm humid spells.'
    ],
    organicTreatments: [
      'Apply bio-fungicide containing Bacillus subtilis.',
      'Neem oil foliar spray (5 ml/L water with mild soap emulsifier).'
    ],
    prevention: [
      'Rotate crops with non-solanaceous plants for 3 years.',
      'Use drip irrigation instead of overhead sprinklers.',
      'Mulch soil around plants to prevent soil-splash fungal transmission.'
    ],
    imageUrl: tomatoEarlyBlightImg
  },
  {
    id: 'dis-2',
    crop: 'Tomato',
    diseaseName: 'Tomato Leaf Curl Virus',
    scientificName: 'Begomovirus (ToLCNV)',
    category: 'Viral',
    severity: 'Critical',
    symptoms: [
      'Upward curling and puckering of leaf margins.',
      'Severe stunting of plant growth and bushy appearance.',
      'Flowers drop prematurely resulting in heavy yield loss.'
    ],
    chemicalTreatments: [
      'Control whitefly vectors using Imidacloprid 17.8 SL (0.5 ml/L).',
      'Spray Thiamethoxam 25 WG at first vector sighting.'
    ],
    organicTreatments: [
      'Yellow sticky traps (15-20 traps per acre) to trap whiteflies.',
      'Spray fish oil rosin soap or garlic oil extract.'
    ],
    prevention: [
      'Plant resistant hybrids (e.g. Arka Rakshak, Lakshmi).',
      'Use fine 40-mesh insect-proof netting in nurseries.',
      'Eradicate weed hosts around field borders.'
    ],
    imageUrl: tomatoLeafCurlImg
  },
  {
    id: 'dis-3',
    crop: 'Rice (Paddy)',
    diseaseName: 'Rice Blast',
    scientificName: 'Magnaporthe oryzae',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: [
      'Spindle-shaped or diamond-shaped lesions with grayish centers on leaves.',
      'Black neck rot causing entire tillers to break and white heads to form.'
    ],
    chemicalTreatments: [
      'Spray Tricyclazole 75 WP (0.6 g/L water) at early boot leaf stage.',
      'Apply Isoprothiolane 40 EC or Kasugamycin.'
    ],
    organicTreatments: [
      'Foliar spray of Pseudomonas fluorescens bio-agent (10 g/L).',
      'Application of fermented cow urine and neem leaf extract solution.'
    ],
    prevention: [
      'Avoid excess nitrogen fertilizer application.',
      'Maintain continuous 5cm standing water during critical growth stages.',
      'Treat seeds with Carbendazim before sowing.'
    ],
    imageUrl: riceBlastImg
  },
  {
    id: 'dis-4',
    crop: 'Rice (Paddy)',
    diseaseName: 'Bacterial Leaf Blight',
    scientificName: 'Xanthomonas oryzae',
    category: 'Bacterial',
    severity: 'High',
    symptoms: [
      'Water-soaked to yellowish-green stripes along leaf margins.',
      'Milky bacterial ooze droplets visible on young lesions in morning moisture.',
      'Leaves dry up completely taking on a bleached straw appearance.'
    ],
    chemicalTreatments: [
      'Spray Copper Hydroxide (2 g/L) mixed with Streptocycline (0.1 g/L).'
    ],
    organicTreatments: [
      'Apply fresh cow dung extract supernatant (5%) as natural bactericide.',
      'Foliar spray of vermicompost tea.'
    ],
    prevention: [
      'Ensure proper drainage during heavy rainy periods.',
      'Grow resistant rice varieties.',
      'Avoid clip-transplanting nursery seedlings.'
    ],
    imageUrl: bacterialLeafBlightImg
  },
  {
    id: 'dis-5',
    crop: 'Potato',
    diseaseName: 'Potato Late Blight',
    scientificName: 'Phytophthora infestans',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: [
      'Water-soaked dark lesions on leaf tips and margins.',
      'White cottony fungal growth on lower leaf surfaces during wet weather.',
      'Rapid rotting of tubers with reddish-brown dry rot.'
    ],
    chemicalTreatments: [
      'Spray Metalaxyl + Mancozeb (2 g/L) or Dimethomorph 50 WP.',
      'Apply Cymoxanil + Mancozeb as curative fungicide.'
    ],
    organicTreatments: [
      'Spray Bordeaux mixture (1%) as protective coating.',
      'Copper-based organic sprays.'
    ],
    prevention: [
      'Destroy volunteer potato plants and cull piles.',
      'Earthing up soil around hills to shield tubers from spores.',
      'Harvest only after vines are completely dead and dry.'
    ],
    imageUrl: potatoLateBlightImg
  },
  {
    id: 'dis-6',
    crop: 'Wheat',
    diseaseName: 'Wheat Rust (Puccinia)',
    scientificName: 'Puccinia graminis / striiformis',
    category: 'Fungal',
    severity: 'High',
    symptoms: [
      'Orange-yellow or reddish-brown powdery pustules arranged in linear stripes on leaves and stems.',
      'Powder rubs off easily onto fingers.',
      'Premature leaf drying leading to shriveled grain.'
    ],
    chemicalTreatments: [
      'Foliar spray of Propiconazole 25 EC (1 ml/L water).',
      'Tebuconazole 250 EC at first pustule appearance.'
    ],
    organicTreatments: [
      'Foliar application of sour buttermilk solution (10%).',
      'Spray garlic-chili spray as bio-fungicide.'
    ],
    prevention: [
      'Plant rust-resistant certified wheat seed strains.',
      'Destroy barberry and alternate wild weed hosts near fields.',
      'Sow seeds early in season to escape high disease pressure.'
    ],
    imageUrl: wheatRustImg
  },
  {
    id: 'dis-7',
    crop: 'Maize (Corn)',
    diseaseName: 'Fall Armyworm Damage',
    scientificName: 'Spodoptera frugiperda',
    category: 'Pest Damage',
    severity: 'Critical',
    symptoms: [
      'Ragged pinholes and irregular chewing holes on leaves.',
      'Sawdust-like yellowish moist frass accumulated in plant whorls.',
      'Caterpillar visible inside central leaf spiral.'
    ],
    chemicalTreatments: [
      'Spray Emamectin Benzoate 5 SG (0.4 g/L) directly into whorls.',
      'Spinetoram 11.7 SC (0.5 ml/L water).'
    ],
    organicTreatments: [
      'Apply neem cake powder into leaf whorls.',
      'Deploy pheromone traps (5 per acre) and releases of Trichogramma wasps.'
    ],
    prevention: [
      'Deep autumn plowing to expose pupae to birds.',
      'Intercrop maize with legume crops like cowpea or desmodium.',
      'Maintain bird perches across fields.'
    ],
    imageUrl: maizeArmywormImg
  },
  {
    id: 'dis-8',
    crop: 'Cotton',
    diseaseName: 'Cotton Bacterial Blight',
    scientificName: 'Xanthomonas citri pv. malvacearum',
    category: 'Bacterial',
    severity: 'High',
    symptoms: [
      'Angular dark brown to black water-soaked leaf spots bounded by veinlets.',
      'Black arm lesions on young branches causing twig snap.',
      'Boll rot with dark sunken spots.'
    ],
    chemicalTreatments: [
      'Spray Copper Oxychloride (2.5 g/L) + Streptocycline (0.1 g/L).'
    ],
    organicTreatments: [
      'Seed treatment with Pseudomonas fluorescens bio-formulation.',
      'Foliar spray of botanical leaf tea.'
    ],
    prevention: [
      'Acid delinting of cotton seeds before sowing.',
      'Burn infected crop residue post-harvest.',
      'Maintain wide row spacing for canopy aeration.'
    ],
    imageUrl: cottonBlightImg
  },
  {
    id: 'dis-9',
    crop: 'Banana',
    diseaseName: 'Banana Black Sigatoka',
    scientificName: 'Mycosphaerella fijiensis',
    category: 'Fungal',
    severity: 'High',
    symptoms: [
      'Reddish-brown specks on leaf undersides expanding into dark streaks with yellow halos.',
      'Large necrotic leaf areas drying out prematurely.',
      'Reduced banana bunch weight and premature ripening.'
    ],
    chemicalTreatments: [
      'Spray Propiconazole 25 EC or Difenoconazole 25 EC.',
      'Rotate systemic fungicides with Mancozeb to prevent resistance.'
    ],
    organicTreatments: [
      'Foliar application of mineral oil or neem seed oil emulsion.',
      'Bio-control using Trichoderma viride ground drenching.'
    ],
    prevention: [
      'De-trashing: prune and destroy spotted lower leaves weekly.',
      'Maintain wide plant spacing (2.5m x 2.5m) for drainage.',
      'Keep plantation weed-free.'
    ],
    imageUrl: bananaSigatokaImg
  },
  {
    id: 'dis-10',
    crop: 'Sugarcane',
    diseaseName: 'Sugarcane Red Rot',
    scientificName: 'Colletotrichum falcatum',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: [
      'Third or fourth leaf yellowing at canopy tips, followed by complete stalk wilting.',
      'Split internal stalk reveals red tissues with white cross bands.',
      'Alcoholic sour odor emanating from rotting cane pith.'
    ],
    chemicalTreatments: [
      'Setts dipping in Carbendazim 50 WP (1g/L water) for 15 minutes before planting.',
      'Drench soil with Triadimefon 25 WP.'
    ],
    organicTreatments: [
      'Treat seed setts with Trichoderma harzianum formulation.',
      'Apply neem cake (150 kg/acre) during basal field preparation.'
    ],
    prevention: [
      'Use certified disease-free tissue culture planting setts.',
      'Avoid flood irrigation from infected sugarcane fields.',
      'Burn stubble after harvesting infected crop.'
    ],
    imageUrl: sugarcaneRedRotImg
  },
  {
    id: 'dis-11',
    crop: 'Chili / Pepper',
    diseaseName: 'Chilli Leaf Curl Virus',
    scientificName: 'Chilli leaf curl virus (ChiLCV)',
    category: 'Viral',
    severity: 'Critical',
    symptoms: [
      'Inward boat-shaped rolling and curling of leaves.',
      'Thickened leaf veins and puckered wrinkled surface.',
      'Stunted plant canopy with tiny malformed chili pods.'
    ],
    chemicalTreatments: [
      'Spray Spiromesifen 22.9 SC (1 ml/L) or Diafenthiuron 50 WP for thrips/whitefly vectors.',
      'Apply Acetamiprid 20 SP (0.2 g/L).'
    ],
    organicTreatments: [
      'Erect blue and yellow sticky traps (20 per acre).',
      'Spray 5% Neem Seed Kernel Extract (NSKE) every 10 days.'
    ],
    prevention: [
      'Grow vector-tolerant chilli cultivars.',
      'Intercrop chilli with 2 rows of maize or sorghum as live barrier.',
      'Mulch soil with silver reflective plastic sheets.'
    ],
    imageUrl: chilliLeafCurlImg
  },
  {
    id: 'dis-12',
    crop: 'Citrus',
    diseaseName: 'Citrus Canker',
    scientificName: 'Xanthomonas citri subsp. citri',
    category: 'Bacterial',
    severity: 'High',
    symptoms: [
      'Raised corky tan-to-brown lesions on leaves, twigs, and fruits.',
      'Oily water-soaked margin surrounded by a yellow halo on foliage.',
      'Fruit drop and skin blemishes reducing commercial market value.'
    ],
    chemicalTreatments: [
      'Spray Copper Oxychloride 50 WP (3g/L) + Streptocycline (100 ppm).',
      'Apply Copper Hydroxide during spring shoot flush.'
    ],
    organicTreatments: [
      'Foliar spray of Panchagavya (3%) or vermicompost extract.',
      'Prune infected twigs during dry winter months.'
    ],
    prevention: [
      'Plant windbreaks around citrus orchards to reduce windborne bacterial splash.',
      'Disinfect pruning tools with 70% alcohol or bleach between trees.',
      'Control leafminer insect larvae that create bacterial entry wounds.'
    ],
    imageUrl: citrusCankerImg
  },
  {
    id: 'dis-13',
    crop: 'Mango',
    diseaseName: 'Mango Anthracnose',
    scientificName: 'Colletotrichum gloeosporioides',
    category: 'Fungal',
    severity: 'High',
    symptoms: [
      'Dark brown to black teardrop spots on blossom panicles and young fruitlets.',
      'Premature flower drop and severe fruit rot post-harvest.',
      'Shot-hole necrotic spots on young tender mango foliage.'
    ],
    chemicalTreatments: [
      'Spray Carbendazim 50 WP (1g/L) or Azoxystrobin 23 SC (1ml/L) at flower emergence.',
      'Apply Prochloraz or Copper Fungicide.'
    ],
    organicTreatments: [
      'Hot water fruit dip (52°C for 5 minutes) post-harvest to kill latent spores.',
      'Foliar spray of bio-fungicide Bacillus subtilis.'
    ],
    prevention: [
      'Prune dead branches to open up orchard canopy for sunlight penetration.',
      'Collect and destroy fallen leaf litter beneath trees.',
      'Avoid harvesting fruit in wet rain conditions.'
    ],
    imageUrl: mangoAnthracnoseImg
  },
  {
    id: 'dis-14',
    crop: 'Papaya',
    diseaseName: 'Papaya Ringspot Virus',
    scientificName: 'Papaya ringspot virus (PRSV)',
    category: 'Viral',
    severity: 'Critical',
    symptoms: [
      'Yellow mosaic mottling and shoe-string distortion of leaf lobes.',
      'Dark green water-soaked oily rings on green fruit skin.',
      'Plant stunting with severe decline in sugar content and fruit yield.'
    ],
    chemicalTreatments: [
      'Vector control using Dimethoate 30 EC (1.5 ml/L) or Imidacloprid.',
      'Spray systemic aphidicide at early nursery stage.'
    ],
    organicTreatments: [
      'Intercrop papaya with border crops like maize or mustard.',
      'Spray neem oil emulsified spray (5 ml/L) weekly.'
    ],
    prevention: [
      'Plant transgenic PRSV-resistant papaya cultivars where available.',
      'Immediately rogue out and burn infected papaya trees.',
      'Keep surrounding areas free of cucurbit weed hosts.'
    ],
    imageUrl: papayaRingspotImg
  },
  {
    id: 'dis-15',
    crop: 'Apple',
    diseaseName: 'Apple Scab',
    scientificName: 'Venturia inaequalis',
    category: 'Fungal',
    severity: 'High',
    symptoms: [
      'Olive-green velvet spots on leaves turning brown and corky.',
      'Deformed, cracked, and scabby spots on apple fruits.',
      'Early leaf drop causing tree weakness across seasons.'
    ],
    chemicalTreatments: [
      'Spray Myclobutanil 10 WP or Difenoconazole 25 EC.',
      'Apply Captan 50 WP or Mancozeb as protective spray at green tip stage.'
    ],
    organicTreatments: [
      'Spray liquid sulfur or Bordeaux mixture during bud break.',
      'Foliar application of potassium bicarbonate solution.'
    ],
    prevention: [
      'Rake and compost fallen leaves in winter to destroy overwintering scab perithecia.',
      'Prune tree canopy for rapid leaf drying after rain.',
      'Plant scab-resistant cultivars like Liberty or Prima.'
    ],
    imageUrl: appleScabImg
  },
  {
    id: 'dis-16',
    crop: 'Coffee',
    diseaseName: 'Coffee Leaf Rust',
    scientificName: 'Hemileia vastatrix',
    category: 'Fungal',
    severity: 'Critical',
    symptoms: [
      'Powdery orange-yellow spots on the underside of coffee leaves.',
      'Chlorotic yellow spots visible on upper leaf surface corresponding to lower lesions.',
      'Massive defoliation leading to dieback of bearing branches.'
    ],
    chemicalTreatments: [
      'Spray Copper Oxychloride 50 WP (0.5%) before monsoon season.',
      'Apply Triadimefon 25 WP (0.05%) or Cyproconazole.'
    ],
    organicTreatments: [
      'Foliar application of bio-agent Verticillium lecanii spores.',
      'Apply Bordeaux mixture (1%) during post-monsoon flush.'
    ],
    prevention: [
      'Grow rust-resistant Arabica selections (e.g. Chandragiri, S.795).',
      'Manage shade tree canopy to ensure 50-60% sunlight penetration.',
      'Maintain adequate soil potassium and nitrogen balance.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'dis-17',
    crop: 'Grape',
    diseaseName: 'Grape Powdery Mildew',
    scientificName: 'Erysiphe necator',
    category: 'Fungal',
    severity: 'High',
    symptoms: [
      'White flour-like powdery growth on leaf surfaces, shoots, and fruit clusters.',
      'Berries crack open exposing seeds, making them susceptible to secondary rot.',
      'Musty odor in vineyard and scarred brownish shoot canes.'
    ],
    chemicalTreatments: [
      'Spray Wettable Sulfur 80 WP (3g/L) or Penconazole 10 EC (0.5ml/L).',
      'Apply Azoxystrobin or Tebuconazole.'
    ],
    organicTreatments: [
      'Foliar spray of diluted cow milk (10%) or potassium bicarbonate (4g/L).',
      'Spray Ampelomyces quisqualis bio-fungicide.'
    ],
    prevention: [
      'Canopy management: leaf pulling around fruit zones to increase airflow.',
      'Avoid high shade and overhead watering in vineyards.',
      'Prune and destroy infected canes in winter.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'dis-18',
    crop: 'Groundnut',
    diseaseName: 'Groundnut Tikka Leaf Spot',
    scientificName: 'Cercospora arachidicola',
    category: 'Fungal',
    severity: 'High',
    symptoms: [
      'Circular reddish-brown to black spots with yellow halos on lower leaves.',
      'Severe defoliation leading to premature pod harvesting and weight loss.',
      'Lesions on stems and petioles causing vine weakening.'
    ],
    chemicalTreatments: [
      'Spray Carbendazim 50 WP (1g/L) + Mancozeb 75 WP (2g/L).',
      'Apply Tebuconazole 250 EC at first leaf spot sighting.'
    ],
    organicTreatments: [
      'Foliar spray of 5% Neem Leaf Extract or Panchagavya.',
      'Bio-control with Trichoderma harzianum soil application.'
    ],
    prevention: [
      'Deep plowing after harvest to bury crop residues.',
      'Crop rotation with cereal crops like sorghum or pearl millet.',
      'Treat seed pods with Thiram or Trichoderma before sowing.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80'
  }
];
