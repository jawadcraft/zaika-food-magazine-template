export interface GlossaryEntry {
  id: string;
  name: string;
  urdu: string;
  description: string;
  usedFor: string;
}

export const glossary: GlossaryEntry[] = [
  {
    id: 'atta',
    name: 'Atta',
    urdu: 'آٹا',
    description: 'Whole wheat flour, stone-ground, used for roti, paratha and as a thickener in nihari.',
    usedFor: 'Roti, paratha, thickening',
  },
  {
    id: 'besan',
    name: 'Besan',
    urdu: 'بیسن',
    description: 'Gram flour made from ground chickpeas. Nutty and absorbent; the base of pakora and kadhi.',
    usedFor: 'Pakora, kadhi, kebabs',
  },
  {
    id: 'desi-ghee',
    name: 'Desi Ghee',
    urdu: 'دیسی گھی',
    description: 'Clarified butter, slow-cooked from cream until nutty and amber. The finishing fat for halwa and saag.',
    usedFor: 'Finishing, frying, festive cooking',
  },
  {
    id: 'haldi',
    name: 'Haldi',
    urdu: 'ہلدی',
    description: 'Turmeric, earthy and bitter, mostly for colour and for its preservative role in curries.',
    usedFor: 'Curries, rice, marinades',
  },
  {
    id: 'zeera',
    name: 'Zeera',
    urdu: 'زیرہ',
    description: 'Cumin seed, toasted or fried whole at the start of a tarka. Warm and slightly smoky.',
    usedFor: 'Tarka, raita, kebabs',
  },
  {
    id: 'dhania',
    name: 'Dhania',
    urdu: 'دھنیا',
    description: 'Both the fresh herb and the ground seed. The seed is citrusy and mild; the leaf is the final green note.',
    usedFor: 'Curries, chutney, garnish',
  },
  {
    id: 'lal-mirch',
    name: 'Lal Mirch',
    urdu: 'لال مرچ',
    description: 'Red chili powder, the backbone of heat and colour in Pakistani cooking. Brands vary enormously in heat.',
    usedFor: 'Curries, marinades, kebabs',
  },
  {
    id: 'garam-masala',
    name: 'Garam Masala',
    urdu: 'گرم مصالحہ',
    description: 'A warm blend, usually cinnamon, cardamom, cloves, black pepper and bay. Added at the end, not the start.',
    usedFor: 'Finishing curries and rice',
  },
  {
    id: 'amchoor',
    name: 'Amchoor',
    urdu: 'آمچور',
    description: 'Dried mango powder, sour and fruity. Used where lemon would be too wet: chaat, chana, kebabs.',
    usedFor: 'Chana, chaat, stuffing',
  },
  {
    id: 'kasuri-methi',
    name: 'Kasuri Methi',
    urdu: 'قصوری میتھی',
    description: 'Dried fenugreek leaves, bitter and deeply aromatic. Crush between the palms before adding.',
    usedFor: 'Handi, butter chicken, parathas',
  },
  {
    id: 'imli',
    name: 'Imli',
    urdu: 'املی',
    description: 'Tamarind, sold as paste or pulp. Sour, dark and essential in chaat and Sindhi curries.',
    usedFor: 'Chutney, chaat, fish curries',
  },
  {
    id: 'basmati',
    name: 'Basmati',
    urdu: 'باسمتی',
    description: 'Long-grained aged rice. It absorbs aroma and stays separate when soaked and par-boiled correctly.',
    usedFor: 'Biryani, pulao, kheer',
  },
  {
    id: 'khoya',
    name: 'Khoya',
    urdu: 'کھویا',
    description: 'Reduced milk solids, sold in blocks. The base of many mithai and a rich addition to halwa.',
    usedFor: 'Mithai, halwa, gulab jamun',
  },
  {
    id: 'paneer',
    name: 'Paneer',
    urdu: 'پنیر',
    description: 'Fresh acid-set cheese, firm enough to grill and mild enough to take on a marinade.',
    usedFor: 'Karahi, tikka, salads',
  },
  {
    id: 'ajwain',
    name: 'Ajwain',
    urdu: 'اجوائن',
    description: 'Carom seeds, thyme-like and sharp. A pinch helps with digestion and flavours pakoras and parathas.',
    usedFor: 'Pakora, paratha, puri',
  },
  {
    id: 'sarson',
    name: 'Sarson',
    urdu: 'سرسوں',
    description: 'Mustard greens, bitter and peppery, cooked slowly into saag. The oil is also used for pickles.',
    usedFor: 'Saag, pickles',
  },
];
