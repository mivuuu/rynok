export type EconomicSector = 
  | 'tech'         // Высокотехнологичная держава / Инновационный лидер
  | 'industry'     // Индустриальная мастерская / Тяжелая промышленность
  | 'resources'    // Сырьевой гигант / Нефтяная/Горнорудная держава
  | 'finance'      // Финансовая гавань / Торгово-логистический хаб
  | 'military'     // Военно-промышленная держава
  | 'autarky'      // Изолированная автаркия / Мобилизационная плановая экономика
  | 'agriculture'; // Аграрная житница

export interface CountryConfig {
  ticker: string;
  currencyName: string;
  countryName: string;
  aliases: string[];
  basePrice: number;
  sectors: EconomicSector[];
  stats: {
    gdpText: string;
    gdpValueBillionUSD: number;
    gdpPerCapitaUSD: number;
    populationText: string;
    populationMillion: number;
    ranks: {
      gdp: number;
      gdpPerCapita: number;
      population: number;
      military?: number;
      lifeExpectancy?: number;
      happiness?: number;
      security?: number;
      education?: number;
      medicine?: number;
      iq?: number;
    };
  };
  sensitivity: {
    inertia: number;       // Множитель сопротивления шокам (чем выше экономика, тем ниже дельта)
    baseVolatility: number;// Фоновый уровень шума Brownian Motion (0.0008 - 0.0025)
  };
}

export const SECTOR_LABELS: Record<EconomicSector, { label: string; icon: string }> = {
  tech: { label: 'Высокие технологии', icon: '🔬' },
  industry: { label: 'Тяжелая промышленность', icon: '⚙️' },
  resources: { label: 'Сырьевой гигант', icon: '🛢️' },
  finance: { label: 'Финансовый хаб', icon: '🏦' },
  military: { label: 'Военная машина', icon: '⚔️' },
  autarky: { label: 'Плановая автаркия', icon: '🛡️' },
  agriculture: { label: 'Аграрная житница', icon: '🌾' },
};

export const COUNTRIES: Record<string, CountryConfig> = {
  ETH: {
    ticker: 'ETH',
    currencyName: 'Эфириум',
    countryName: 'Люменария',
    aliases: ['люменари', 'люменар', 'люменарией', 'люменарию', 'lumenaria', 'eth', 'эфириум'],
    basePrice: 250.00,
    sectors: ['tech', 'industry', 'resources', 'finance'],
    stats: {
      gdpText: '$39,2 трлн',
      gdpValueBillionUSD: 39200,
      gdpPerCapitaUSD: 174100,
      populationText: '225,1 млн',
      populationMillion: 225.1,
      ranks: { gdp: 1, gdpPerCapita: 2, population: 1, military: 1, lifeExpectancy: 2, happiness: 7, security: 10, education: 1, medicine: 1, iq: 1 }
    },
    sensitivity: { inertia: 0.65, baseVolatility: 0.0009 }
  },
  NEL: {
    ticker: 'NEL',
    currencyName: 'Нельд',
    countryName: 'Негеция',
    aliases: ['негеци', 'негецией', 'негецию', 'негеции', 'negetia', 'negesia', 'nel', 'нельд'],
    basePrice: 175.00,
    sectors: ['tech', 'industry', 'finance', 'resources'],
    stats: {
      gdpText: '$27,3 трлн',
      gdpValueBillionUSD: 27300,
      gdpPerCapitaUSD: 149900,
      populationText: '182,1 млн',
      populationMillion: 182.1,
      ranks: { gdp: 2, gdpPerCapita: 3, population: 3, military: 3, lifeExpectancy: 4, happiness: 8, security: 11, education: 2, medicine: 2, iq: 2 }
    },
    sensitivity: { inertia: 0.70, baseVolatility: 0.0010 }
  },
  VYN: {
    ticker: 'VYN',
    currencyName: 'Вейрон',
    countryName: 'Аустра',
    aliases: ['аустр', 'аустрой', 'аустру', 'аустры', 'austra', 'vyn', 'вейрон'],
    basePrice: 180.00,
    sectors: ['military', 'autarky'],
    stats: {
      gdpText: '$21,8 трлн',
      gdpValueBillionUSD: 21800,
      gdpPerCapitaUSD: 102400,
      populationText: '212,9 млн',
      populationMillion: 212.9,
      ranks: { gdp: 3, gdpPerCapita: 4, population: 2, military: 2, lifeExpectancy: 10, happiness: 18, security: 23, education: 12, medicine: 7, iq: 7 }
    },
    sensitivity: { inertia: 0.70, baseVolatility: 0.0014 }
  },
  VNG: {
    ticker: 'VNG',
    currencyName: 'Вонга',
    countryName: 'Вергилия',
    aliases: ['вергили', 'вергилией', 'вергилию', 'фрв', 'vergilia', 'vng', 'вонга'],
    basePrice: 95.00,
    sectors: ['industry'],
    stats: {
      gdpText: '$9,7 трлн',
      gdpValueBillionUSD: 9700,
      gdpPerCapitaUSD: 71600,
      populationText: '135,5 млн',
      populationMillion: 135.5,
      ranks: { gdp: 4, gdpPerCapita: 5, population: 5, military: 5, lifeExpectancy: 13, happiness: 14, security: 17, education: 7, medicine: 4, iq: 3 }
    },
    sensitivity: { inertia: 0.85, baseVolatility: 0.0012 }
  },
  YRL: {
    ticker: 'YRL',
    currencyName: 'Ярл',
    countryName: 'Ярландия',
    aliases: ['ярланди', 'ярландией', 'ярландию', 'yarlandia', 'yrl', 'ярл'],
    basePrice: 75.00,
    sectors: ['tech'],
    stats: {
      gdpText: '$5,4 трлн',
      gdpValueBillionUSD: 5400,
      gdpPerCapitaUSD: 64300,
      populationText: '84 млн',
      populationMillion: 84,
      ranks: { gdp: 5, gdpPerCapita: 6, population: 7, military: 9, lifeExpectancy: 3, happiness: 9, security: 9, education: 4, medicine: 3, iq: 5 }
    },
    sensitivity: { inertia: 0.90, baseVolatility: 0.0013 }
  },
  OIL: {
    ticker: 'OIL',
    currencyName: 'Ойл',
    countryName: 'Гросс',
    aliases: ['гросс', 'гросса', 'гроссу', 'гросси', 'гросссия', 'gross', 'oil', 'ойл'],
    basePrice: 55.00,
    sectors: ['tech', 'industry'],
    stats: {
      gdpText: '$3,5 трлн',
      gdpValueBillionUSD: 3500,
      gdpPerCapitaUSD: 51900,
      populationText: '67,4 млн',
      populationMillion: 67.4,
      ranks: { gdp: 6, gdpPerCapita: 8, population: 9, military: 13, lifeExpectancy: 5, happiness: 1, security: 3, education: 3, medicine: 5, iq: 4 }
    },
    sensitivity: { inertia: 0.95, baseVolatility: 0.0013 }
  },
  ADM: {
    ticker: 'ADM',
    currencyName: 'Адлермарка',
    countryName: 'Аурумберг',
    aliases: ['аурумберг', 'aurumberg', 'адлермарк', 'adlermark', 'adm'],
    basePrice: 50.00,
    sectors: ['industry', 'resources'],
    stats: {
      gdpText: '$2,8 трлн',
      gdpValueBillionUSD: 2800,
      gdpPerCapitaUSD: 20300,
      populationText: '138,2 млн',
      populationMillion: 138.2,
      ranks: { gdp: 7, gdpPerCapita: 18, population: 4 }
    },
    sensitivity: { inertia: 1.00, baseVolatility: 0.0014 }
  },
  VTN: {
    ticker: 'VTN',
    currencyName: 'Витан',
    countryName: 'Критания',
    aliases: ['критани', 'кританией', 'кританию', 'critania', 'vtn', 'витан'],
    basePrice: 45.00,
    sectors: ['military'],
    stats: {
      gdpText: '$2,7 трлн',
      gdpValueBillionUSD: 2700,
      gdpPerCapitaUSD: 32300,
      populationText: '83,7 млн',
      populationMillion: 83.7,
      ranks: { gdp: 8, gdpPerCapita: 12, population: 8, military: 4, lifeExpectancy: 12, happiness: 23, security: 22, education: 19, medicine: 19, iq: 6 }
    },
    sensitivity: { inertia: 1.00, baseVolatility: 0.0018 }
  },
  RVN: {
    ticker: 'RVN',
    currencyName: 'Ровен',
    countryName: 'Роха',
    aliases: ['роха', 'рохи', 'роху', 'рохой', 'рохе', 'roha', 'rvn', 'ровен'],
    basePrice: 35.00,
    sectors: ['resources', 'agriculture'],
    stats: {
      gdpText: '$2 трлн',
      gdpValueBillionUSD: 2000,
      gdpPerCapitaUSD: 40500,
      populationText: '49,4 млн',
      populationMillion: 49.4,
      ranks: { gdp: 9, gdpPerCapita: 10, population: 14, military: 8, lifeExpectancy: 14, happiness: 10, security: 13, education: 10, medicine: 6, iq: 12 }
    },
    sensitivity: { inertia: 1.05, baseVolatility: 0.0015 }
  },
  SHK: {
    ticker: 'SHK',
    currencyName: 'Шакар',
    countryName: 'Эшкирия',
    aliases: ['эшкири', 'эшкирией', 'эшкирию', 'eshkiria', 'shk', 'шакар'],
    basePrice: 30.00,
    sectors: ['resources', 'agriculture'],
    stats: {
      gdpText: '$1,7 трлн',
      gdpValueBillionUSD: 1700,
      gdpPerCapitaUSD: 32800,
      populationText: '51,9 млн',
      populationMillion: 51.9,
      ranks: { gdp: 10, gdpPerCapita: 11, population: 12, military: 10, lifeExpectancy: 18, happiness: 15, security: 16, education: 17, medicine: 17, iq: 15 }
    },
    sensitivity: { inertia: 1.10, baseVolatility: 0.0016 }
  },
  KRN: {
    ticker: 'KRN',
    currencyName: 'Кайрен',
    countryName: 'Новая Кайландия',
    aliases: ['нова кайланди', 'новой кайландии', 'кайланди', 'нк', 'kailandia', 'krn', 'кайрен'],
    basePrice: 22.00,
    sectors: ['industry'],
    stats: {
      gdpText: '$1,1 трлн',
      gdpValueBillionUSD: 1100,
      gdpPerCapitaUSD: 17300,
      populationText: '63,6 млн',
      populationMillion: 63.6,
      ranks: { gdp: 11, gdpPerCapita: 21, population: 10, military: 11, lifeExpectancy: 16, happiness: 16, security: 14, education: 11, medicine: 16, iq: 13 }
    },
    sensitivity: { inertia: 1.15, baseVolatility: 0.0015 }
  },
  RSH: {
    ticker: 'RSH',
    currencyName: 'Рашен',
    countryName: 'Расшатай',
    aliases: ['расшата', 'расшатаем', 'расшатаю', 'rasshatay', 'rsh', 'рашен'],
    basePrice: 18.00,
    sectors: ['autarky'],
    stats: {
      gdpText: '$935 млрд',
      gdpValueBillionUSD: 935,
      gdpPerCapitaUSD: 8900,
      populationText: '104,8 млн',
      populationMillion: 104.8,
      ranks: { gdp: 12, gdpPerCapita: 22, population: 6, military: 6, lifeExpectancy: 19, happiness: 17, security: 15, education: 18, medicine: 18, iq: 19 }
    },
    sensitivity: { inertia: 1.20, baseVolatility: 0.0017 }
  },
  PRN: {
    ticker: 'PRN',
    currencyName: 'Проционская прона',
    countryName: 'Процион',
    aliases: ['процион', 'procyon', 'prn'],
    basePrice: 18.00,
    sectors: ['industry', 'finance'],
    stats: {
      gdpText: '$780 млрд',
      gdpValueBillionUSD: 780,
      gdpPerCapitaUSD: 18500,
      populationText: '42,2 млн',
      populationMillion: 42.2,
      ranks: { gdp: 13, gdpPerCapita: 19, population: 15 }
    },
    sensitivity: { inertia: 1.20, baseVolatility: 0.0016 }
  },
  FRT: {
    ticker: 'FRT',
    currencyName: 'Фертмарка',
    countryName: 'Фертенберг',
    aliases: ['фертенберг', 'фертенберга', 'фертенбергу', 'фертенберге', 'фертенбергом', 'fertenberg', 'фертмарка', 'фертмарки', 'фертмарку', 'фертмарке', 'фертмаркой', 'фертмарок', 'fertmarka', 'фартмарка', 'frt', 'энланди', 'энландией', 'энландию', 'enlandia', 'end'],
    basePrice: 16.00,
    sectors: ['agriculture', 'industry'],
    stats: {
      gdpText: '$765 млрд',
      gdpValueBillionUSD: 765,
      gdpPerCapitaUSD: 20800,
      populationText: '36,8 млн',
      populationMillion: 36.8,
      ranks: { gdp: 14, gdpPerCapita: 17, population: 17, military: 17, lifeExpectancy: 9, happiness: 6, security: 8, education: 8, medicine: 10, iq: 17 }
    },
    sensitivity: { inertia: 1.20, baseVolatility: 0.0015 }
  },
  VLT: {
    ticker: 'VLT',
    currencyName: 'Вельт',
    countryName: 'Мантия',
    aliases: ['манти', 'мантией', 'мантию', 'mantia', 'vlt', 'вельт'],
    basePrice: 32.00,
    sectors: ['finance'],
    stats: {
      gdpText: '$680 млрд',
      gdpValueBillionUSD: 680,
      gdpPerCapitaUSD: 31800,
      populationText: '21,4 млн',
      populationMillion: 21.4,
      ranks: { gdp: 15, gdpPerCapita: 13, population: 18, military: 14, lifeExpectancy: 8, happiness: 5, security: 4, education: 5, medicine: 8, iq: 8 }
    },
    sensitivity: { inertia: 1.15, baseVolatility: 0.0014 }
  },
  ETW: {
    ticker: 'ETW',
    currencyName: 'Этвейн',
    countryName: 'Этрория',
    aliases: ['этрори', 'этрорией', 'этрорию', 'etroria', 'etw', 'этвейн'],
    basePrice: 40.00,
    sectors: ['finance'],
    stats: {
      gdpText: '$355 млрд',
      gdpValueBillionUSD: 355,
      gdpPerCapitaUSD: 177500,
      populationText: '2 млн',
      populationMillion: 2,
      ranks: { gdp: 16, gdpPerCapita: 1, population: 24, military: 22, lifeExpectancy: 7, happiness: 4, security: 2, education: 6, medicine: 9, iq: 11 }
    },
    sensitivity: { inertia: 1.10, baseVolatility: 0.0016 }
  },
  AZM: {
    ticker: 'AZM',
    currencyName: 'Азмар',
    countryName: 'Асмаин',
    aliases: ['асмаин', 'асмаина', 'асмаину', 'asmain', 'azm', 'азмар'],
    basePrice: 12.00,
    sectors: ['tech', 'resources'],
    stats: {
      gdpText: '$320 млрд',
      gdpValueBillionUSD: 320,
      gdpPerCapitaUSD: 18100,
      populationText: '17,7 млн',
      populationMillion: 17.7,
      ranks: { gdp: 17, gdpPerCapita: 20, population: 19, military: 18, lifeExpectancy: 11, happiness: 3, security: 7, education: 13, medicine: 13, iq: 9 }
    },
    sensitivity: { inertia: 1.25, baseVolatility: 0.0017 }
  },
  HRN: {
    ticker: 'HRN',
    currencyName: 'Хисолийская крона',
    countryName: 'Хисолия',
    aliases: ['хисоли', 'хисолией', 'хисолию', 'hisolia', 'hrn', 'хисолийская крона', 'хисолийской кроны', 'хисолийскую крону', 'крона', 'хейран'],
    basePrice: 10.00,
    sectors: ['industry'],
    stats: {
      gdpText: '$300 млрд',
      gdpValueBillionUSD: 300,
      gdpPerCapitaUSD: 7800,
      populationText: '38,4 млн',
      populationMillion: 38.4,
      ranks: { gdp: 18, gdpPerCapita: 23, population: 16, military: 16, lifeExpectancy: 15, happiness: 12, security: 6, education: 15, medicine: 14, iq: 18 }
    },
    sensitivity: { inertia: 1.30, baseVolatility: 0.0018 }
  },
  URE: {
    ticker: 'URE',
    currencyName: 'Урийский нельд',
    countryName: 'Урия',
    aliases: ['ури', 'урией', 'урию', 'uria', 'ure', 'урийский нельд'],
    basePrice: 25.00,
    sectors: ['agriculture', 'finance'],
    stats: {
      gdpText: '$215 млрд',
      gdpValueBillionUSD: 215,
      gdpPerCapitaUSD: 47800,
      populationText: '4,5 млн',
      populationMillion: 4.5,
      ranks: { gdp: 19, gdpPerCapita: 9, population: 22, military: 19, lifeExpectancy: 1, happiness: 2, security: 1, education: 14, medicine: 12, iq: 10 }
    },
    sensitivity: { inertia: 1.15, baseVolatility: 0.0012 }
  },
  OMY: {
    ticker: 'OMY',
    currencyName: 'Омай',
    countryName: 'Гайяна',
    aliases: ['гайян', 'гайяной', 'гайяну', 'gayana', 'omy', 'омай'],
    basePrice: 4.50,
    sectors: ['autarky'],
    stats: {
      gdpText: '$160 млрд',
      gdpValueBillionUSD: 160,
      gdpPerCapitaUSD: 3100,
      populationText: '51,7 млн',
      populationMillion: 51.7,
      ranks: { gdp: 20, gdpPerCapita: 24, population: 13, military: 12, lifeExpectancy: 23, happiness: 22, security: 21, education: 23, medicine: 23, iq: 23 }
    },
    sensitivity: { inertia: 1.45, baseVolatility: 0.0024 }
  },
  TSH: {
    ticker: 'TSH',
    currencyName: 'Торшиллинг',
    countryName: 'Тория',
    aliases: ['тория', 'тории', 'торию', 'торией', 'торийск', 'toria', 'thoria', 'торшиллинг', 'tsh'],
    basePrice: 10.00,
    sectors: ['resources', 'military'],
    stats: {
      gdpText: '$155 млрд',
      gdpValueBillionUSD: 155,
      gdpPerCapitaUSD: 25800,
      populationText: '6 млн',
      populationMillion: 6,
      ranks: { gdp: 21, gdpPerCapita: 15, population: 20 }
    },
    sensitivity: { inertia: 1.30, baseVolatility: 0.0018 }
  },
  NVR: {
    ticker: 'NVR',
    currencyName: 'Северный велар',
    countryName: 'Северный Сапах',
    aliases: ['северный сапах', 'северного сапаха', 'северному сапаху', 'сс', 'north sapakh', 'nvr', 'северный велар'],
    basePrice: 5.50,
    sectors: ['industry'],
    stats: {
      gdpText: '$100 млрд',
      gdpValueBillionUSD: 100,
      gdpPerCapitaUSD: 22200,
      populationText: '4,5 млн',
      populationMillion: 4.5,
      ranks: { gdp: 22, gdpPerCapita: 16, population: 21, military: 20, lifeExpectancy: 20, happiness: 19, security: 19, education: 20, medicine: 20, iq: 20 }
    },
    sensitivity: { inertia: 1.35, baseVolatility: 0.0020 }
  },
  TGR: {
    ticker: 'TGR',
    currencyName: 'Тангар',
    countryName: 'Пагристан',
    aliases: ['пагристан', 'пагристана', 'пагристану', 'pagristan', 'tgr', 'тангар'],
    basePrice: 3.00,
    sectors: ['autarky'],
    stats: {
      gdpText: '$95 млрд',
      gdpValueBillionUSD: 95,
      gdpPerCapitaUSD: 1700,
      populationText: '54,3 млн',
      populationMillion: 54.3,
      ranks: { gdp: 23, gdpPerCapita: 25, population: 11, military: 15, lifeExpectancy: 22, happiness: 21, security: 20, education: 22, medicine: 22, iq: 22 }
    },
    sensitivity: { inertia: 1.50, baseVolatility: 0.0025 }
  },
  SVR: {
    ticker: 'SVR',
    currencyName: 'Южный велар',
    countryName: 'Южный Сапах',
    aliases: ['южный сапах', 'южного сапаха', 'южному сапаху', 'юс', 'south sapakh', 'svr', 'южный велар'],
    basePrice: 5.00,
    sectors: ['industry'],
    stats: {
      gdpText: '$90 млрд',
      gdpValueBillionUSD: 90,
      gdpPerCapitaUSD: 28100,
      populationText: '3,2 млн',
      populationMillion: 3.2,
      ranks: { gdp: 24, gdpPerCapita: 14, population: 23, military: 21, lifeExpectancy: 21, happiness: 20, security: 18, education: 21, medicine: 21, iq: 21 }
    },
    sensitivity: { inertia: 1.35, baseVolatility: 0.0020 }
  },
  FRZ: {
    ticker: 'FRZ',
    currencyName: 'Ферзак',
    countryName: 'Ферондия',
    aliases: ['феронди', 'ферондией', 'ферондию', 'ferondia', 'frz', 'ферзак'],
    basePrice: 8.50,
    sectors: ['agriculture'],
    stats: {
      gdpText: '$55 млрд',
      gdpValueBillionUSD: 55,
      gdpPerCapitaUSD: 58900,
      populationText: '933 тыс.',
      populationMillion: 0.933,
      ranks: { gdp: 25, gdpPerCapita: 7, population: 25, military: 23, lifeExpectancy: 6, happiness: 11, security: 5, education: 9, medicine: 15, iq: 14 }
    },
    sensitivity: { inertia: 1.25, baseVolatility: 0.0018 }
  }
};
